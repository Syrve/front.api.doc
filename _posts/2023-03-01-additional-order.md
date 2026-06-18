---
title: Added the ability to merge orders into an additional order via the API
layout: default
tags: v8
---

In API V8, the method [`MarkOrderAsAdditional`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_MarkOrderAsAdditional.htm) has been added, which allows you to designate the order [`current`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Editors_Stubs_IOrderStub.htm) as an additional order to the order [`parent`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Editors_Stubs_IOrderStub.htm). The property [`GroupOrderId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_GroupOrderId.htm) of the current order is set equal to the property [`Id`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Common_IEntity_Id.htm) of the parent order, or to null if parent == null.

The current order cannot be null, the parent can be null if you need to cancel the merging of orders into an additional order. The current order must be open, the parent can be either an open or closed order. Both the current and parent orders cannot be delivery orders.