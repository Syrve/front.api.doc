---
title: Added the ability to delete plugin data from an order
layout: default
---
To the methods [`AddOrderExternalData`](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Editors_IEditSession_AddOrderExternalData.htm) and [`TryGetOrderExternalDataByKey`](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_TryGetOrderExternalDataByKey.htm), which allowed saving arbitrary data as part of an order and, accordingly, reading it from there, a method [`DeleteOrderExternalData`](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Editors_IEditSession_DeleteOrderExternalData.htm) has been added, allowing the removal of unnecessary external data from the order.