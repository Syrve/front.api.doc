---
title: Closing a Paid Delivered Delivery Order from the API
layout: default
tags: v8preview1 v8
---

Starting from API V8Preview1, it became possible to close a delivery directly from the plugin.

Courier delivery can be closed by calling the method
[`SetDeliveryCloseTime`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_SetDeliveryCloseTime.htm).
At this point, the delivery order must be in the "Closed" status
([`IDeliveryOrder.Status`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_Status.htm) ==
[`OrderStatus.Closed`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_OrderStatus.htm)),
i.e., paid. The payment for delivery orders was made earlier, which we mentioned in
[the note](https://syrve.github.io/front.api.doc/2020/12/23/pay-deliveries.html).
The delivery itself must be in the "Delivered" status
([`IDeliveryOrder.DeliveryStatus`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_DeliveryStatus.htm) ==
[`DeliveryStatus.Delivered`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Brd_DeliveryStatus.htm)).
You can mark the delivery as delivered by sequentially calling the methods
[`SetDeliveryDelivered`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_SetDeliveryDelivered.htm) and
[`ChangeDeliveryActualDeliverTime`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryActualDeliverTime.htm).

The method takes a parameter for the delivery close time `DateTime? closeTime`.
If this parameter is set to `null`, the method will change the delivery status from "Closed" back to "Delivered".

This method does not work for self-pickup deliveries, as to close such a delivery, it simply needs to be paid for, as mentioned in
[the note](https://syrve.github.io/front.api.doc/2020/12/23/pay-deliveries.html),
and returning such a delivery implies canceling the order (i.e., refunding payments), which is currently not supported from the API.