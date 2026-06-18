---
title: Editing an Order Before Printing the Service Receipt
layout: default
tags: v8preview4 v8
---

In the API V8Preview4, the ability to edit an order directly before printing the service receipt has been introduced.

Before printing the service receipt, the notification [`BeforeServiceCheque`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_INotificationService_BeforeServiceCheque.htm) is triggered. It now allows changing the order through [`IOperationService`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_IOperationService.htm), which has become available in the notification arguments.