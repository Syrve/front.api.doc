---
title: Ability to check if a dish in a specific size is available for sale
layout: default
tags: v9preview3 v9
---

Starting from V9Preview3, it became possible to check the inclusion of a dish in the menu in the specified size:
[`GetIncludedInMenu`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetIncludedInMenu.htm).
However, before calling, you need to ensure that the dish is not deleted:
[`IProduct.IsActive`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_IsActive.htm) is `true`.


Previously, the API already had the ability to get a list of sections where the product is available for sale in at least one size:
[`GetIncludedInMenuSectionsByProduct`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetIncludedInMenuSectionsByProduct.htm),
as well as the ability to call to get the price from the order:
[`GetPrice`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetPrice.htm).