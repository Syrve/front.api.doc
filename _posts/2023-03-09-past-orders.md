---
title: Retrieving Closed Orders
layout: default
tags: v8preview4 v8
---

In the API V8Preview4, the ability to retrieve information about closed orders has been expanded.


The method [`GetPastOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPastOrder.htm) has been modified and now requires only the order Id.

Two new methods have also been added:
[`GetPastOrders`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPastOrders.htm) and
[`GetPastOrdersBySum`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPastOrdersBySum.htm).

[`GetPastOrders`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPastOrders.htm)
allows searching for an order by its number.
If the order number is not provided, information about all closed orders for the specified time interval will be returned.

[`GetPastOrdersBySum`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPastOrdersBySum.htm)
searches for orders by the total payment amount (after all discounts and surcharges).

In the above methods, specifying a time interval is optional.
If not provided, the interval will default to the last 3 months.