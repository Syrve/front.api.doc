---
title: Notification BeforeProceedOrderPayment when paying via API
layout: default
tags: v9preview3 v9
---
Now the event [`BeforeProceedOrderPayment`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_BeforeProceedOrderPayment.htm) is generated not only when paying for an order through the UI but also when calling payment API methods such as [`PayOrder`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_PayOrder.htm).

This allows plugins to perform necessary checks and actions before payment regardless of the method of initiation. For example, the AlcoholMarkingPlugin now correctly checks the volumes of strong alcohol when paying via API.