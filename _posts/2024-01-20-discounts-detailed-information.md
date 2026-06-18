---
title: Getting Detailed Information About Discounts
layout: default
tags: v9preview1 v9
---

In the V9Preview1 API, discounts now have a property that indicates whether the discount is a loyalty discount (discount by SyrveCard or similar)
[`IDiscountType.IsCardLoyalty`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IDiscountType_IsCardLoyalty.htm).
You can also now get detailed information about loyalty discounts through [`IOperationService.GetCardLoyaltyDiscounts`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetCardLoyaltyDiscounts.htm). Information can only be obtained for open orders. After payment, the method will always return an empty collection.

Additionally, the method [`IEditSession.AddSyrveCardDiscounts`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_AddCardDiscounts.htm) has been renamed to [`IEditSession.AddCardLoyaltyDiscounts`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_AddCardLoyaltyDiscounts.htm).