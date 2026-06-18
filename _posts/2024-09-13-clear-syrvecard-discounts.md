---
title: Ability to Remove Coupon and Clear Manual Discounts from SyrveCard in Order
layout: default
tags: v9preview3 v9
---

Starting from V9Preview3, it is now possible to remove a coupon and clear manual discounts from SyrveCard in an order.

To remove a coupon, use the method [`ChangeOrderSyrveCard5Coupon`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_ChangeOrderCard5Coupon.htm) with 'null' as the second argument.

To remove a manual discount, use the method [`ChangeOrderAppliedSyrveCard5ManualConditions`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_ChangeOrderAppliedCard5ManualConditions.htm) with 'null' or an empty List&lt;Guid&gt; as the second argument.