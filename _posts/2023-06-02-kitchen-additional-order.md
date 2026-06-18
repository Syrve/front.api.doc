---
title: Additional Orders for Kitchen Orders
layout: default
tags: v8preview6 v8
---

In the Api V8Preview6, the ability to create additional orders for kitchen orders has been added.

The formation of a kitchen additional order occurs after creating the corresponding [`additional order`](https://en.syrve.help/articles/front-8-0/topic-48/a/h2_1) for a closed order at the waiter station. That is, if an additional order is created at the waiter station, then when it is printed, the created kitchen order will also be considered an additional order to the kitchen order, to which the additional order was made.

For this purpose, a field [`GroupKitchenOrderId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_GroupKitchenOrderId.htm) has been added to [`IKitchenOrder`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrder.htm), which contains the id of the kitchen order to which this order is an additional order.

Alternatively, an order can be marked as an additional order using the operation [`MarkOrderAsAdditional`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_MarkOrderAsAdditional.htm). Existing kitchen orders will receive the same connection as their waiter parts.