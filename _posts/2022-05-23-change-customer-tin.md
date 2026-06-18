---
title: Changing Customer TIN from the Plugin
layout: default
tags: v7
---

The API has added the ability to change the customer TIN through the `CustomerTin` field in the [`BeforeDoCheckActionResult`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Cheques_BeforeDoCheckActionResult.htm) class, which is returned by the [`BeforeDoCheckAction`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IChequeTaskProcessor_BeforeDoCheckAction.htm) method of the [`IChequeTaskProcessor`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Editors_IChequeTaskProcessor.htm) interface.

### Usage

```csharp
public class CustomChequeTaskProcessor : IChequeTaskProcessor
{
    public BeforeDoCheckActionResult BeforeDoCheckAction(ChequeTask chequeTask, IOrder order,
        IOperationService operations)
    {
        return new BeforeDoCheckActionResult
        {
            CustomerTin = "1234567890", // Setting the customer TIN
            CashierName = "John Doe",
            Sales = chequeTask.Sales
        };
    }
}
```

### See also

* [`IChequeTaskProcessor`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IChequeTaskProcessor.htm)
* [`BeforeDoCheckActionResult`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_BeforeDoCheckActionResult.htm)
* [`ChequeTask`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeTask.htm)