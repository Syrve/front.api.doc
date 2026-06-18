---
title: Creating Kitchen Orders from API
layout: default
tags: v8preview7 v8
---

In the API V8Preview7, the method [`CreateKitchenOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CreateKitchenOrder.htm) was added, which allows creating a kitchen order through the API.

This kitchen order will not contain the "waiter part," so all fiscal operations must be conducted through external systems.

[`CreateKitchenOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CreateKitchenOrder.htm) allows creating an empty kitchen order. This can be useful for cases when it is necessary to transfer external data between points ([`AddOrUpdateKitchenOrderExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddOrUpdateKitchenOrderExternalData.htm), [`TryGetKitchenOrderExternalDataByKey`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderExternalDataByKey.htm)).

Dishes cannot be added to kitchen orders created through the API. However, such a kitchen order can be cleared of all dishes. For this purpose, the method [`DeleteKitchenOrderItems`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_DeleteKitchenOrderItems.htm) was added. This method works only for orders created through the API.

Also, to make it easier to distinguish whether this is a standard kitchen order or one created through [`CreateKitchenOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CreateKitchenOrder.htm), a field [`IsExternal`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_IsExternal.htm) was added to [`IKitchenOrder`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrder.htm).