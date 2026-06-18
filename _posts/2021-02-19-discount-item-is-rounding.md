---
title: A Flag to Distinguish Rounding from Regular Discounts
layout: default
---

In the V7 API, a flag has been added to distinguish rounding from a regular discount. If the discount [`IAppliedDiscountItem.IsRounding == true`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IAppliedDiscountItem_IsRounding.htm), it means this is a service discount for rounding the order.