---
title: Custom Properties (ProductTags) for Product (IProduct)
layout: default
tags: v8
---

In the V8 API, custom properties for products [`IProduct.ProductTags`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Assortment_IProduct_ProductTags.htm) have been introduced, as well as the ability to retrieve all custom properties and their groups using the calls [`GetProductTags`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetProductTags.htm) and [`GetProductTagGroups`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetProductTagGroups.htm) respectively.

Retrieving specific custom properties by identifier [`GetProductTagById`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetProductTagById.htm), [`TryGetProductTagById`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetProductTagById.htm).

Retrieving specific groups of custom properties by identifier [`GetProductTagGroupById`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetProductTagGroupById.htm), [`TryGetProductTagGroupById`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetProductTagGroupById.htm).

Retrieving the group for a specific custom property is available through the property [`IProductTag.Group`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Assortment_IProductTag_Group.htm).