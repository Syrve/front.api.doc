---
title: Ability to Work with an Order During the DoCheque Operation in ICashRegister
layout: default
tags: v9preview1 v9
---

In the API V9Preview1, the ability to work with an order during the [`DoCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoCheque.htm) operation has been introduced, using [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm).

To change any order data, for example, to add external data using [`AddOrderExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_AddOrderExternalData.htm), it is necessary to use [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm), which is an input argument of [`DoCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoCheque.htm).

Since the order is already in the [`status`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_OrderStatus.htm) `Bill` during the execution of [`DoCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoCheque.htm), most operations are unavailable.