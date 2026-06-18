---
title: Events Between Plugins
layout: default
tags: v9preview2 v9

---

In the V9Preview2 API, the ability to create and use custom events has been added.

The following operations have been introduced for this purpose:

- [`GetExternalNotificationSubscription`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetExternalNotificationSubscription.htm)
- [`InvokeExternalNotification`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_InvokeExternalNotification.htm)
- [`GetAllExternalNotificationsNames `](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetAllExternalNotificationsNames.htm)


[`GetExternalNotificationSubscription(string subscriptionName)`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetExternalNotificationSubscription.htm) - this operation allows subscribing to a custom event with the name ***subscriptionName***. If it does not exist, it will register it and immediately subscribe to it. The maximum length of the event name is **256** characters.

Example usage:

	IDisposable subscription;
	subscription =
		PluginContext.Operations
			.GetExternalNotificationSubscription(subscriptionName)
			.Subscribe(Console.WriteLine);

[`GetAllExternalNotificationsNames() `](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetAllExternalNotificationsNames.htm) - this operation allows retrieving a list of all registered event names on the terminal.

[`InvokeExternalNotification(string subscriptionName, string notificationData)`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_InvokeExternalNotification.htm) - this operation triggers the notification of a custom event with the name ***subscriptionName*** to all its subscribers and passes the information in text form ***notificationData***. The maximum length of the information is **32000** characters.

Example usage:

	var subscriptionName = PluginContext.Operations.GetAllExternalNotificationsNames().Last();
    PluginContext.Operations.InvokeExternalNotification(subscriptionName, Guid.NewGuid().ToString());

 It is important to know that events are shared across all terminals in the group, allowing notifications to be sent not only to local plugins but also to plugins of other terminals. Notifications can also be triggered from any plugin of the terminal group, even if that plugin is not subscribed to the event.

In the [`SamplePlugin`](https://github.com/syrve/front.api.sdk/tree/master/sample/v9preview2/Resto.Front.Api.SamplePlugin), a [`sample`](https://github.com/syrve/front.api.sdk/blob/master/sample/v9preview2/Resto.Front.Api.SamplePlugin/ExternalNotificationsTester.cs) of using custom events has been added.