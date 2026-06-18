---
title: The signature of extension methods for obtaining related/child objects has changed
layout: default
---
In `PluginContext.Operations`, there are methods for obtaining related objects — for example, you can get the parent product group using [`PluginContext.Operations.TryGetParentByProduct(product)`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_TryGetParentByProduct.htm). For convenience, these methods have paired extension methods to the input arguments (for example, `product.TryGetParent(PluginContext.Operations)`). Starting from V7, this call becomes simpler, you no longer need to specify `PluginContext.Operations`: [`product.TryGetParent()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetParent.htm).

The change affected the following methods:

* [`TryGetSectionSchema`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Organization_Sections_RestaurantSectionExtensions_TryGetSectionSchema.htm)
* [`TryGetParent`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetParent.htm)/[`TryGetParent`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductGroupExtensions_TryGetParent.htm)
* [`GetSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_GetSimpleModifiers.htm)/[`TryGetSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetSimpleModifiers.htm)
* [`GetGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_GetGroupModifiers.htm)/[`TryGetGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetGroupModifiers.htm)
* [`GetIncludedInMenuSections`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_GetIncludedInMenuSections.htm)/[`TryGetIncludedInMenuSections`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetIncludedInMenuSections.htm)
* [`GetDisabledSizes`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_GetDisabledSizes.htm)/[`TryGetDisabledSizes`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetDisabledSizes.htm)
* [`GetTemplatedModifiersParams`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_GetTemplatedModifiersParams.htm)/[`TryGetTemplatedModifiersParams`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductExtensions_TryGetTemplatedModifiersParams.htm)
* [`GetChildProducts`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductGroupExtensions_GetChildProducts.htm)/[`TryGetChildProducts`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductGroupExtensions_TryGetChildProducts.htm)
* [`GetChildGroups`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductGroupExtensions_GetChildGroups.htm)/[`TryGetChildGroups`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_ProductGroupExtensions_TryGetChildGroups.htm)
* [`GetCommonSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_GetCommonSimpleModifiers.htm)/[`TryGetCommonSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_TryGetCommonSimpleModifiers.htm)
* [`GetCommonGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_GetCommonGroupModifiers.htm)/[`TryGetCommonGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_TryGetCommonGroupModifiers.htm)
* [`GetSplittableSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_GetSplittableSimpleModifiers.htm)/[`TryGetSplittableSimpleModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_TryGetSplittableSimpleModifiers.htm)
* [`GetSplittableGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_GetSplittableGroupModifiers.htm)/[`TryGetSplittableGroupModifiers`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Assortment_CompoundItemTemplateExtensions_TryGetSplittableGroupModifiers.htm)

Additionally, some Get/TryGet pairs have had Get methods removed that could return `null`:

* `GetSectionSchema(IRestaurantSection)`
* `GetParent(IProduct)`
* `GetParent(IProductGroup)`