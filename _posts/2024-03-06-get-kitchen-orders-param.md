---
title: Optional Export of External Plugin Data When Retrieving All Kitchen Orders
layout: default
tags: v9preview1 v9
---

In the API V9Preview1 for the method [`GetKitchenOrders`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetKitchenOrders.htm), an optional parameter _includeExternalData_ has been added, allowing the export of external plugin data when retrieving kitchen orders.

If the parameter _includeExternalData_ is set to `true`, all kitchen orders will be returned with the populated field [`IKitchenOrder.ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_ExternalData.htm) — all external data from all plugins.

If external plugin data was not requested when retrieving all kitchen orders, it can always be obtained for a specific kitchen order using the method [`TryGetKitchenOrderExternalDataByKey`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryGetKitchenOrderExternalDataByKey.htm).