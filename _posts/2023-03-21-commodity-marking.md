---
title: Transmitting Product Mark through API
layout: default
tags: v8
---

The ability to transmit the product mark when creating an order through the API has been added. The mark is available through the field [`ChequeSale.Ffd12`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_Tasks_ChequeSale_Ffd12.htm).

Limitations:

* The mark is transmitted only for FFD 1.2 format
* Fractional quantities of marked products are not implemented

### See also

* [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm)
* [`ChequeSale.Ffd12`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_Tasks_ChequeSale_Ffd12.htm)
* [Working with marked products](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IOrderItem.htm)
* [Creating orders through API](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_IOperationService_CreateOrder.htm)