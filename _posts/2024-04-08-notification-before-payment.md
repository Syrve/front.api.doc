---
title: Added Notification for Payment Addition to Order
layout: default
tags: v8

---

In [`INotificationService`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_INotificationService.htm) a notification
[`BeforePaymentAdded`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_INotificationService_BeforePaymentAdded.htm) has been added.
The notification is triggered before adding a payment to the order. If any of the subscribed plugins throw an `OperationCanceledException`,
the payment addition will be canceled.