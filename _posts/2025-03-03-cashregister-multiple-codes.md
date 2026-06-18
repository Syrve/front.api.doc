---
title: Support for Multiple Marking Codes
layout: default
tags: v9preview5 v9
---
The class [`CashRegisterDriverParameters`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Tasks_CashRegisterDriverParameters.htm) has been updated with the property `IsMultipleMarkingCodesPerUnitSupported`, which indicates whether the fiscal register supports multiple marking codes for a single item in the receipt.

This is useful for proper handling of marked goods, where multiple marking codes can be associated with a single unit of goods.

