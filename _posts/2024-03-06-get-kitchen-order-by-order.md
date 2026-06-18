---
title: Retrieving Kitchen Order by Regular Order
layout: default
tags: v9preview1 v9
---

In the API V9Preview1, the method [`TryGetKitchenOrderByOrder`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderByOrder.htm) has been added, allowing you to return a kitchen order for a regular order. If a kitchen order has not been created for this order in the given group, the value `null` will be returned.