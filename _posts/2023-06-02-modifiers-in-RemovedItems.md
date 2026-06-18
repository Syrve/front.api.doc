---
title: Removed Items Without Printing Modifiers
layout: default
tags: v8preview6 v8
---

In the V8Preview6 API, a new list [`RemovedItems`](https://syrve.github.io/front.api.doc/2023/05/18/removed-items-without-printing.html) was described.

The interface [`IRemovedOrderItem`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_IRemovedOrderItem.htm) has been extended. Two fields, [`Id`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IRemovedOrderItem_Id.htm) and [`ParentId`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IRemovedOrderItem_ParentId.htm), have been added. These fields will allow establishing a connection between removed modifiers and the dishes they relate to.

It is worth noting a specific case when removing [`pizzas`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_IOrderCompoundItem.htm): since a pizza actually consists of a [`PrimaryComponent`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrderCompoundItem_PrimaryComponent.htm) and a [`SecondaryComponent`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrderCompoundItem_SecondaryComponent.htm), when removed, the common modifiers from the list [`CommonModifiers`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrderCompoundItem_CommonModifiers.htm) will be evenly distributed among all components of the pizza.