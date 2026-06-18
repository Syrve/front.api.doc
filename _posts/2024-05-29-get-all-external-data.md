---
title: Getting All ExternalData
layout: default
tags: v9preview3 v9
---

The methods [`GetOrderAllExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetOrderAllExternalData.htm), [`GetKitchenOrderAllExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetKitchenOrderAllExternalData.htm), and [`GetKitchenOrderItemAllExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetKitchenOrderItemAllExternalData.htm) now return a dictionary (key - string identifier, value - [`ExternalDataItem`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_DataTransferObjects_ExternalData_ExternalDataItem.htm)) instead of just values. This significantly speeds up working with external data.

```csharp
// Getting all external data for the order
var allData = PluginContext.Operations.GetOrderAllExternalData(order);

foreach (var kvp in allData)
{
    var key = kvp.Key;
    var value = kvp.Value;
    PluginContext.Log.Info($"External data: {key} = {value.Value}");
}
```

### See also

* [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm)
* [`IOperationService.GetOrderAllExternalData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetOrderAllExternalData.htm)
* [`ExternalDataItem`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_ExternalDataItem.htm)
* [Working with external data](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_Editors_IEditSession_AddOrderExternalData.htm)