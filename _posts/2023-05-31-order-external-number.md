---
title: New Order Property ExternalNumber
layout: default
tags: v8preview4 v8
---

Starting from API version V8Preview4, a new property [`IOrder.ExternalNumber`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_ExternalNumber.htm) has been added to the order, which stores the order number in an external system.
The value of this property can be changed using the new method [`IEditSession.ChangeOrderExternalNumber`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderExternalNumber.htm).

The ExternalNumber property can now be used to build OLAP reports on sales for orders that have come to the front from external systems. The value of ExternalNumber is displayed in the Sales Report in the "External Order Number" column.