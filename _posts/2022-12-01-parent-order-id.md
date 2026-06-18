---
title: ParentOrderId Added to Order
layout: default
tags: v8preview3 v8
---

In the API V8Preview3, an optional [`IOrder.ParentOrderId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_ParentOrderId.htm) has been added to allow referencing the "original order" for scenarios where a new order has been created as a result of splitting an order or transferring a guest from the original order to the new one.