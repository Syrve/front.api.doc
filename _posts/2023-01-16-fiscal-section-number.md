---
title: Fiscal Section Number in API
layout: default
tags: v8
---

The API has added the ability to retrieve the fiscal section number of a dish at any moment. Previously, the number was only available when obtaining [`ChequeTask`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeTask.htm).

New properties have been added:

* [`FiscalSectionMap`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Organization_ITerminalGroup_FiscalSectionMap.htm) in [`ITerminalGroup`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_ITerminalGroup.htm) - a map of the correspondence between cooking place types and FR section numbers
* [`CookingPlaceType`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_CookingPlaceType.htm) in [`IProduct`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm) - the cooking place type for the product
* [`Kitchen`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrderServiceItem_Kitchen.htm) in [`IOrderServiceItem`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IOrderServiceItem.htm) - the kitchen where the order item is prepared

### Usage

```csharp
var terminal = PluginContext.Operations.GetHostTerminal();
var terminalGroup = PluginContext.Operations.GetHostTerminalGroup();

var orderItem = order.Items.OfType<IOrderProductItem>().First();
var cookingPlaceType = orderItem.Product.CookingPlaceType;
var kitchen = orderItem.Kitchen;

// Getting the fiscal section number
var fiscalSection = terminalGroup.FiscalSectionMap[cookingPlaceType];
```

### See also

* [`ITerminalGroup`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Organization_ITerminalGroup.htm)
* [`IProduct`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm)
* [`IOrderServiceItem`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_IOrderServiceItem.htm)
* [`ChequeSale`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeSale.htm)