---
title: Added Arguments to the Notification for Deleting Printed Dishes
layout: default
---
Starting from version Syrve 6.3 in API V6, new parameters have been added to the callback [`INotificationService.SubscribeOnBeforeDeletePrintedItem`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnBeforeDeletePrintedItem.htm) and [`NotificationServiceExtensions.SubscribeOnBeforeDeletePrintedItem`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Extensions_NotificationServiceExtensions_SubscribeOnBeforeDeletePrintedItem.htm).

Parameters:

- collection `IOrderRootItem` – the top-level items being deleted;
- collection `IOrderModifierItem` – the modifiers being deleted if they are removed without the dish;
- `IDeletionMethod` – the reason for deletion.