---
title: Ability to Edit Stop List
layout: default
tags: v8
---

In Api V8, it has become possible to add a dish to the stop list in only one size or without specifying a size [`AddProductToStopList`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddProductToStopList.htm).

It is now possible to see that a dish in a certain size has been added to the stop list [`IsStopListProductSellingRestricted`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_IsStopListProductSellingRestricted.htm).

To get the entire list of the stop list, you now need to use the call [`GetStopListProductsRemainingAmounts`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetStopListProductsRemainingAmounts.htm), which returns a dictionary with the key of the instance [`ProductAndSize`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Assortment_ProductAndSize.htm), containing the specific product [`IProduct`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm) and its size [`IProductSize`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Assortment_IProductSize.htm).

To remove all items from the stop list, you need to use the function [`ClearStopList`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_ClearStopList.htm).

To remove a specific dish from the stop list, use [`RemoveProductFromStopList`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_RemoveProductFromStopList.htm), where the product/dish must be specified, but the size is optional and can be `null`.

Setting the remaining amounts for a dish in the stop list [`SetStopListProductRemainingAmount`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_SetStopListProductRemainingAmount.htm) - it is available to specify only values from 0.001 to 999.999, the size is optional and can be `null`.

The check for product sales restrictions has been renamed to [`CheckStopListProductsSellingRestrictions`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CheckStopListProductsSellingRestrictions.htm) and now takes a dictionary where the key is [`ProductAndSize`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Assortment_ProductAndSize.htm), and the value is still the quantity.

When attempting to use API calls, a user who does not have the rights to clear/remove/add/set the remaining amounts for stop lists (Edit stop list and quick menu `F_EM`) will throw an exception.

When trying to add a dish with a size to the stop list, it is always checked that the size for the dish can be applied according to its size scale; otherwise, an exception will be thrown.

To track changes in stop lists, the event has been renamed from `ProductsRemainingAmountsChanged` to [`StopListProductsRemainingAmountsChanged`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_INotificationService_StopListProductsRemainingAmountsChanged.htm).