---
title: Optimization of Kitchen Order Processing Methods
layout: default
tags: v9preview6 v9
---
The methods for handling kitchen orders in [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm) have been optimized. Instead of passing full object models, only identifiers are now used, which significantly reduces data transmission time.

The following methods have been optimized:

- [`AddOrUpdateKitchenOrderExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderExternalData.htm) — now accepts the kitchen order ID instead of the full model
- [`SetKitchenOrderProcessingStatus`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_SetKitchenOrderProcessingStatus.htm) — uses the ID instead of the [`IKitchenOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrder.htm) object
- [`TryGetKitchenOrderExternalDataByKey`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderExternalDataByKey.htm) — optimized for ID-based operations
- [`ChangeKitchenOrderItemsProcessingStatus`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ChangeKitchenOrderItemsProcessingStatus.htm) — reduced the amount of data transmitted

This decreases the number of API calls and enhances overall performance, especially noticeable in plugins like KDS Balancer, where operations with kitchen orders are frequently performed.