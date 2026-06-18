---
title: Extension of KitchenOrderDto
layout: default
tags: v9preview1 v9
---

In the API V9Preview1, the class [`KitchenOrderDto`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Kitchen_KitchenOrderDto.htm) has been extended to achieve the most accurate configuration of [creating kitchen orders via the API](https://syrve.github.io/front.api.doc/2023/08/23/creating-kitchen-orders-from-api.html).

The following fields have been added:

- [`ExternalNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_KitchenOrderDto_ExternalNumber.htm) - the external order number, similar to the [`ExternalNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrder_ExternalNumber.htm) of the waiter order.
- [`TabName`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_KitchenOrderDto_TabName.htm) - the name of the tab, similar to the [`TabName`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrder_TabName.htm) of the waiter order.
- [`OriginName`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_KitchenOrderDto_OriginName.htm) - the name of the aggregator, similar to the [`OriginName`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrder_OriginName.htm) of the waiter order.
- [`CookingPriority`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_KitchenOrderDto_CookingPriority.htm) - determines the order of displaying orders on the kitchen screen. The higher the value, the higher the priority of the order and its position in the list.
- [`IsTopCookingPriority`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_KitchenOrderDto_IsTopCookingPriority.htm) - a special value for priority - such orders always have the highest positions in the order list and are highlighted in a special color.

All added fields are displayed or affect the display of the order on the kitchen screen. You can view the appearance via the following [`link`](https://en.syrve.help/articles/#!front-8-8/topic-33).

