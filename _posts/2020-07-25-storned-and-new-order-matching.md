---
title: It has become possible to match returned and new orders
layout: default
---

In V7Preview4, we renamed the order return event to
[`OrderStorned`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_OrderStorned.htm),
adding a new argument `Guid newOrderId` —
the identifier of the new order that is the cent of the returned one, with which further work will take place.
We also added a new field to the order
[`StornedOrderId`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IOrder_StornedOrderId.htm) —
the identifier of the very returned order from which the current order was centered during the return (storno) operation.
This field is not filled in if the order has not been returned.