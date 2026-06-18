---
title: Added Product Purchase Setting at Checkout
layout: default
tags: v9preview5 v9
---
The interface [`ICashRegister`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_ICashRegister.htm) has been updated with the property [`CanBuy`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_ICashRegister_CanBuy.htm), which indicates whether the cash register supports the product purchase operation.

This is useful for plugins that work with product purchases, including those with negative pricing, through cash register equipment.