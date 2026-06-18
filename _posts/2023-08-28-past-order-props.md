---
title: More Information on Orders from Closed Cash Shifts
layout: default
tags: v8preview7 v8
---

In the API V8Preview7, information has been added about whether the order has been deleted, storned, information about which order the current one was storned from, as well as a list of orders that belong to the same group as the current order.

- [`PastOrder.Deleted`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_Deleted.htm)
— whether the order was deleted;
- [`PastOrder.Storned`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_Storned.htm)
— whether the order was storned in the cash shift in which it was paid, or the current order is an order returning an order from a closed cash shift (note: if the original order was not storned in the cash shift in which it was paid and was only returned from a closed cash shift, this property will be `false`);
- [`PastOrder.SourceOrderInfo`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_SourceOrderInfo.htm)
— information about the order from which the current order was storned during the stornation or return from a closed cash shift;
- [`PastOrder.GroupOrderInfo`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_GroupOrderInfo.htm)
— information about the order that the current order belongs to
(here will be information either about the order from which the current order was storned during the stornation,
or about the order that the current order is an additional order to,
or about the order that was first as a result of splitting into 2FR,
if the listed original orders were themselves first in the group;
or about the current order if it is the first (or only) in the group,
and if the original order itself was in a group, then the group of the current order will be the group of the original order);
- [`PastOrder.GroupPastOrders`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_GroupPastOrders.htm)
— a list of orders that belong to the same group as the current order
(orders having the same property [`GroupOrderInfo`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_GroupOrderInfo.htm) as the current order).

Thus, to understand whether the current order has ever been storned, you need to check its property
[`Storned`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_Storned.htm),
if it is `false`, then additionally check if there are any grouped orders referencing the current one through the property
[`SourceOrderInfo`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_PastOrder_SourceOrderInfo.htm):

```
if (pastOrder.Storned || pastOrder.GroupPastOrders.Any(o => o.SourceOrderInfo?.OrderId == pastOrder.OrderId)
    // This order has already been storned.
```

When attempting to return
([`StornoPastOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_StornoPastOrder.htm))
an already storned order, SyrveFront will check the new right `CAN_STORN_CLOSED_ORDERS_AGAIN ("F_STRNA", "Repeat return of an order from a closed cash shift")`.