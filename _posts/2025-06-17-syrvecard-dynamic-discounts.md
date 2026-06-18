---
title: Changing Dynamic Discounts for SyrveCard via API
layout: default
tags: v9preview7 v9
---
The ability to set and modify dynamic discounts for SyrveCard in orders via the API has been added.

The new method [`ChangeOrderSyrveCard5DynamicDiscounts`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderCard5DynamicDiscounts.htm) allows plugins to modify dynamic discounts for SyrveCard in orders.

Previously, the property [`DynamicDiscounts`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_ICard51OrderInfo_DynamicDiscounts.htm) was read-only, and there was no way to programmatically change these discounts. This complements existing methods such as [`ChangeOrderAppliedSyrveCard5ManualConditions`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderAppliedCard5ManualConditions.htm) and [`ChangeOrderSyrveCard5Coupon`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderCard5Coupon.htm).