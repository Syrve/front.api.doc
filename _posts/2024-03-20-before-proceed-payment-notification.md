---
title: Notification of Payment Process Start
layout: default
tags: v9 v9preview1
---

A notification has been added [`BeforeProceedOrderPayment`](https://syrve.github.io/front.api.sdk/v9/html/E_Resto_Front_Api_INotificationService_BeforeProceedOrderPayment.htm), which is executed before the payment process starts (on the checkout screen when the "Pay" button is pressed).

### Capabilities

Allows plugins to:
* Perform additional checks before payment
* Make changes to the order at the payment initiation stage through the provided [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm)

### Example Usage

```csharp
// Subscribing to the notification
var subscription = PluginContext.Notifications
    .BeforeProceedOrderPayment
    .Subscribe(notification =>
    {
        var order = notification.Order;
        var operations = notification.Operations;

        // Performing checks or changes
        var editSession = operations.CreateEditSession();

        // Adding external data or other operations
        editSession.AddOrderExternalData(
            "PaymentInitiated",
            new ExternalDataItem(DateTime.Now.ToString(), false),
            order
        );

        operations.SubmitChanges(editSession);
    });
```

### See also

* [`INotificationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_INotificationService.htm)
* [Event Notifications](https://syrve.github.io/front.api.sdk/v9/html/N_Resto_Front_Api_Notifications.htm)
* [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm)