---
title: Added the ability to determine whether to start cooking when adding a dish to an order
layout: default
---

Starting from V7, the product [`IProduct`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm) has the property [`ImmediateCookingStart`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Assortment_IProduct_ImmediateCookingStart.htm), which indicates whether the service should be initiated or cooking should start immediately after adding to the order.

This property in Syrve Office corresponds to the "Print on Add" setting in the product card.
This setting is common for both dishes ([`IOrderCookingItem`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IOrderCookingItem.htm)) and time-based services ([`IOrderServiceItem`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IOrderServiceItem.htm)), but the semantics differ:

* for dishes — whether to start cooking the dish immediately after adding to the order ([`PrintOrderItems`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_PrintOrderItems.htm)),
* for time-based services — whether to start the service immediately after adding to the order ([`StartService`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_StartService.htm)).