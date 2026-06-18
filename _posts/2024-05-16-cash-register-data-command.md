---
title: GetCashRegisterData Command and NearPaperEnd Status
layout: default
tags: v9 v9preview3
---

The Front API has added the command [`GetCashRegisterData`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetCashRegisterData.htm) to retrieve the status of the cash register without performing printing operations.

A new status [`NearPaperEnd`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_CashRegisterStatusField.htm) has also been added to [`CashRegisterStatusField`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_CashRegisterStatusField.htm) - an indicator of the approaching end of paper.

```csharp
// Getting the status of the cash register
var cashRegisterData = PluginContext.Operations.GetCashRegisterData(cashRegister);

if (cashRegisterData.Status.Contains(CashRegisterStatusField.NearPaperEnd))
{
    // Warn the user about the need to replace the roll
}
```

### See also

* [`ICashRegister`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Settings_ICashRegister.htm)