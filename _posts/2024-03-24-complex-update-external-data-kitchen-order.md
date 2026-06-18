---
title: Comprehensive Change of ExternalData in Kitchen Order
layout: default
tags: v9preview1 v9
---

In Api V9Preview1, two new operations were added - [`ComplexAddOrUpdateKitchenOrderAndItemsExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ComplexAddOrUpdateKitchenOrderAndItemsExternalData.htm) and [`ComplexDeleteKitchenOrderAndItemsExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ComplexDeleteKitchenOrderAndItemsExternalData.htm).

[`ComplexAddOrUpdateKitchenOrderAndItemsExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ComplexAddOrUpdateKitchenOrderAndItemsExternalData.htm) - allows for bulk adding/updating of `ExternalData` for a kitchen order and all its items.

[`ComplexDeleteKitchenOrderAndItemsExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ComplexDeleteKitchenOrderAndItemsExternalData.htm) - allows for the simultaneous deletion of all unnecessary `ExternalData` for a kitchen order and all its items.

These operations will be especially useful in cases of active use of external data: the operations generate the notification [`KitchenOrderChanged`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_KitchenOrderChanged.htm) only once, and they are executed faster than multiple uses of [`AddOrUpdateKitchenOrderExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderExternalData.htm) / [`AddOrUpdateKitchenOrderItemExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderItemExternalData.htm) / [`DeleteKitchenOrderExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_DeleteKitchenOrderExternalData.htm) / [`DeleteKitchenOrderItemExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_DeleteKitchenOrderItemExternalData.htm).