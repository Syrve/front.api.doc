---
title: Added ExternalNumber Property to PastOrder
layout: default
tags: v9preview5 v9
---
In [`IPastOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IPastOrder.htm), the property [`ExternalNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IPastOrder_ExternalNumber.htm) has been added, which contains the external order number.

This allows plugins to retrieve the order number from external systems for paid orders and perform searches using this number.