---
title: Batch Stop List
layout: default
tags: v9 v9preview2
---

The commands [`AddProductToStopList`](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_IOperationService_AddProductToStopList.htm) and [`RemoveProductFromStopList`](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_IOperationService_RemoveProductFromStopList.htm) have been expanded to allow for the transmission of product lists and the execution of operations within a single transaction.

Benefits:

* Significant acceleration of operations when working with large product lists
* Reduced system load due to operation grouping
* Atomicity of changes

### See also

* [`IStopList`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IStopList.htm)