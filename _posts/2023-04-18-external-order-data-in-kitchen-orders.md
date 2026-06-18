---
title: ExternalData in Kitchen Order
layout: default
tags: v8
---

The Api V8 has added the ability to record ExternalData for kitchen orders. This will allow storing and transmitting necessary additional information related to the order.

For this purpose, 3 methods were created in the Api:

- [`AddOrUpdateKitchenOrderExternalData(IKitchenOrder order, string key, string value)`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderExternalData.htm) - Adding information __value__ to the kitchen order __order__ with the key __key__;
- [`TryGetKitchenOrderExternalDataByKey(IKitchenOrder order, string key`](https://syrve.github.io/front.api.sdk/v8/search.html?SearchText=AddOrUpdateKitchenOrderExternalData) - Attempt to retrieve ExternalData information from the order __order__ with the key __key__;
- [`DeleteKitchenOrderExternalData(IKitchenOrder order, string key)`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderExternalDataByKey.htm) - Deleting the record from the order __order__ with the key __key__.