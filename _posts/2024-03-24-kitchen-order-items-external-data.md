---
title: ExternalData for Kitchen Order Items
layout: default
tags: v8
---

In Api V8, the capabilities for specifying external information (`ExternalData`) for kitchen orders have been expanded. Now it can also be provided for order items.

The following operations have been added for this purpose:

- [`AddOrUpdateKitchenOrderItemExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderItemExternalData.htm) - add or update ExternalData for an order item
- [`DeleteKitchenOrderItemExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_DeleteKitchenOrderItemExternalData.htm) - delete ExternalData from an order item by a specified key
- [`TryGetKitchenOrderItemExternalDataByKey`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderItemExternalDataByKey.htm) - get ExternalData from an order item by a specified key
- [`GetKitchenOrderItemAllExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetKitchenOrderItemAllExternalData.htm) - get all ExternalData from an order item

It is worth noting that for the [`OLAP Sales Report`](https://en.syrve.help/articles/office-8-7/topic-109) for kitchen order items, the ExternalData (field `Public plugin data on preparation`) will also record the order's ExternalData. In case of key matches, the priority is given to the ExternalData of the item.