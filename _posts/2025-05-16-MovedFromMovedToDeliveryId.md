---
title: Extension of Information on Transferred Delivery Order
layout: default
tags: v8preview7 v8
---

Starting from V8Preview7, when transferring a delivery order to a new point, it is possible to track which group the current delivery order was transferred from and to. It is also now known which order at the old point became the source of the current one.

In addition to the existing property [`MovedToDeliveryId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_MovedToDeliveryId.htm), the delivery order [`IDeliveryOrder`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm) has new fields:
- [`MovedFromDeliveryId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_MovedFromDeliveryId.htm) - the previous identifier of the delivery order before transferring to the new point
- [`MovedFromTerminalGroupId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_MovedFromTerminalGroupId.htm) - the identifier of the group to which the previous delivery point belonged
- [`MovedToTerminalGroupId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_MovedToTerminalGroupId.htm) - the identifier of the group to which the current delivery point belongs

With this data, it is easy to determine the chain of movement of the delivery order when it is transferred to a new point.

To change the values of the fields containing information about the transfer of the delivery order, the existing method [`IEditSession.ChangeDeliveryMovedId`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryMovedId.htm) has been replaced with a new method
[`IEditSession.ChangeDeliveryMoveIds`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryMoveIds.htm),
which allows editing any of the properties `MovedFromDeliveryId`, `MovedFromTerminalGroupId`, `MovedToDeliveryId`, `MovedToTerminalGroupId`.
The previously existing method `IEditSession.ChangeDeliveryMovedId` has been removed.