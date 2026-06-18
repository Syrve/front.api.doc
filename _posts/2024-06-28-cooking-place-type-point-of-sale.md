---
title: Getting Point of Sale by Cooking Place Type
layout: default
tags: v9preview2 v9
---

In the API V9Preview2, a method for obtaining a point of sale by cooking place type [`TryGetPointOfSaleByCookingPlaceType`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryGetPointOfSaleByCookingPlaceType.htm) has been added.
The method takes a cooking place type [`ICookingPlaceType`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_ICookingPlaceType.htm) and returns a point of sale [`IPointOfSale`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_IPointOfSale.htm).

If you need to obtain the cash register associated with the cooking place type, you can use the property [`CashRegister`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Organization_IPointOfSale_CashRegister.htm).
