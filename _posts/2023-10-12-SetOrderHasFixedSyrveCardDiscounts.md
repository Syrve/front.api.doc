---
title: Ability to Change the hasFixedSyrveCardDiscounts Parameter
layout: default
tags: v8
---

Starting from API V8, we renamed the hasSyrveCardDiscounts parameter of the [`CreateOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_CreateOrder.htm),
[`CreateDeliveryOrder`](https://syrve.github.io/front.api.sdk/v8/html/Overload_Resto_Front_Api_Editors_IEditSession_CreateDeliveryOrder.htm) methods to hasFixedSyrveCardDiscounts, and also added the ability to change it.

To do this, a new method [`SetOrderHasFixedSyrveCardDiscounts`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_SetOrderHasFixedCardDiscounts.htm) has been added to the API,
which allows you to change the value of [`HasFixedDiscounts`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_ICard51OrderInfo_HasFixedDiscounts.htm) for both delivery and regular orders.