---
title: Added the ability to edit an order when deleting a payment via the plugin
layout: default
tags: v8

---

The V8 API has added the ability to edit an order when deleting a payment via the plugin through the method call [`OnPaymentDeleting`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IPaymentProcessor_OnPaymentDeleting.htm).

Editing the current order is now possible through the argument `IOperationService operationService` of this method.