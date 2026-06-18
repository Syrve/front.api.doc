---
title: Added the ability to find a list of available dish modifiers considering price categories
layout: default
---

Starting from V7, it will be possible to find a list of available modifiers considering price categories for dishes with and without modifier schemes.
This will allow displaying the composition of modifiers in the menu in establishments that work with price categories and orders for changing the price list, when a particular modifier in the dish composition may be available or unavailable depending on the assigned [order](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IOrder_PriceCategory.htm) or [section](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_IRestaurantSection_DefaultPriceCategory.htm) price category.

The methods listed below now accept [`IPriceCategory`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IPriceCategory.htm) as an argument.
The parameter is not mandatory, i.e., you can pass `null` if it is important to know the availability of modifiers without considering the price category.

Getting modifiers for a dish without a modifier scheme:

- Simple modifiers ([`IProduct.GetSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetSimpleModifiers.htm)
or [`IOperationService.GetSimpleModifiersByProduct`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetSimpleModifiersByProduct.htm))
- Group modifiers ([`IProduct.GetGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetGroupModifiers.htm)
or [`IOperationService.GetGroupModifiersByProduct`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetGroupModifiersByProduct.htm))

Getting modifiers for a dish with a modifier scheme:

- Common simple modifiers ([`ICompoundItemTemplate.GetCommonSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetCommonSimpleModifiers.htm)
or [`IOperationService.GetCommonSimpleModifiersByCompoundItemTemplate`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetCommonSimpleModifiersByCompoundItemTemplate.htm))
- Splittable simple modifiers ([`ICompoundItemTemplate.GetSplittableSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetSplittableSimpleModifiers.htm)
or [`IOperationService.GetSplittableSimpleModifiersByCompoundItemTemplate`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetSplittableSimpleModifiersByCompoundItemTemplate.htm))
- Common group modifiers ([`ICompoundItemTemplate.GetCommonGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetCommonGroupModifiers.htm)
or [`IOperationService.GetCommonGroupModifiersByCompoundItemTemplate`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetCommonGroupModifiersByCompoundItemTemplate.htm))
- Splittable group modifiers ([`ICompoundItemTemplate.GetSplittableGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_OperationArgumentExtensions_GetSplittableGroupModifiers.htm)
or [`IOperationService.GetSplittableGroupModifiersByCompoundItemTemplate`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetSplittableGroupModifiersByCompoundItemTemplate.htm))