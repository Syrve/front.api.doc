---
title: Extending the functionality of the fiscal registrar
layout: default
tags: v6
permalink: /v6/en/ChequeTaskProcessor.html
---

## Introduction

The commands of the fiscal registrar can be supplemented with any other operations.
For example, if preliminary work needs to be done before printing the payment receipt for an order or performing operations after printing this receipt.
Schematic representation can be shown as follows:

![DoCheque](../../img/chequeTaskProcessor/doCheque.png)

If the plugin needs to gain control during the printing of the fiscal payment receipt or order return, as well as during the processes of deposit, withdrawal, printing X and Z reports, it is sufficient to implement the interface [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm) and register it by calling the API method [`RegisterChequeTaskProcessor()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_RegisterChequeTaskProcessor.htm):
```cs
var chequeTaskProcessor = new ChequeTaskProcessor()
PluginContext.Operations.RegisterChequeTaskProcessor(chequeTaskProcessor);
```

All commands of the interface [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm) can interrupt the execution of the main operation: fiscalization of the receipt, deposit, withdrawal, printing X and Z reports. To do this, an exception of any kind must be thrown in the command body.
For example, let's set a condition — orders cannot be closed on a virtual fiscal registrar (FR):
```cs
public BeforeDoCheckActionResult BeforeDoCheckAction(ChequeTask chequeTask, ICashRegisterInfo device, CashRegisterChequeExtensions chequeExtensions, IViewManager viewManager)
{
	// For example: allow printing payment and prepayment receipts only on a real device.
	if (device.IsVirtual)
		throw new Exception("Cash register is virtual. Please close order only on real device.");

	PluginContext.Log.InfoFormat("Before do cheque on cash register: {0} ({1})", device.FriendlyName, device.Id);

	...
}
```
Then, when paying for an order on a virtual FR SyrveFront, an error message will be displayed and the order will remain open:

![BeforeDoChequeException](../../img/chequeTaskProcessor/beforeDoChequeException.png)

An example of implementing the interface [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm) and its registration can be found in the SDK SamplePlugin project.


## Interface [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm)

Let's take a closer look at the commands of [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm).


### 1. [`BeforeDoCheckAction`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeDoCheckAction.htm)

[`BeforeDoCheckAction()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeDoCheckAction.htm) - a command that is executed before the fiscalization of the receipt. This can be closing an order, returning an order, pre-check, canceling a pre-check, returning goods.
Its main purpose is to check the possibility of performing the operation and to add additional information to the receipt.

##### How to add additional information to the receipt?

There are 2 ways to add additional information to the receipt:
- By adding a receipt template "Supplement to the fiscal receipt": *Syrve Office  => “Administration” => “Receipt Templates” => “Add” => “Type: Supplement to the fiscal receipt”*.
The template written here will be added to the end of the receipt [`chequeTask.TextAfterCheque`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Tasks_BillTask_TextAfterCheque.htm).
This method is not related to extending the functionality of the FR, and using it does not require registering your own [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm).

![AddChequeExtensionsSyrveOffice](../../img/chequeTaskProcessor/addChequeExtensionsSyrveOffice.png)

- The plugin has the ability to add its values to [`chequeTask.TextBeforeCheque`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Tasks_BillTask_TextBeforeCheque.htm), [`chequeTask.TextAfterCheque`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Tasks_BillTask_TextAfterCheque.htm), as well as change the cashier's name [`chequeTask.cashierName`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Tasks_CashRegisterTask_CashierName.htm). This data will be sent to the FR for printing. To do this, it is necessary to fill in the corresponding fields in the returned value of type [`BeforeDoCheckActionResult`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_BeforeDoCheckActionResult.htm). If modification of the fields is not required, simply return null.
```cs
public BeforeDoCheckActionResult BeforeDoCheckAction(ChequeTask chequeTask, ICashRegisterInfo device, CashRegisterChequeExtensions chequeExtensions, IViewManager viewManager)
{
	var beforeCheque = new List<Data.Print.Document>();
	var documentBefore = new Data.Print.Document();
	documentBefore.Markup.Add(new XElement(Tags.LargeFont, "Welcome"));
	documentBefore.Markup.Add(new XElement(Tags.SmallFont, "tel. 555-123456"));
	beforeCheque.Add(documentBefore);

	var afterCheque = new List<Data.Print.Document>();
	var documentAfter = new Data.Print.Document();
	documentBefore.Markup.Add(new XElement(Tags.SmallFont, "Thank you for shopping"));
	documentBefore.Markup.Add(new XElement(Tags.QRCode, "syrve.com"));
	beforeCheque.Add(documentAfter);

	return new BeforeDoCheckActionResult
	{
		BeforeCheque = beforeCheque,
		AfterCheque = afterCheque,
		CashierName = "CashierName"
	};
}
```

The arguments of the function [`BeforeDoCheckAction()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeDoCheckAction.htm):
- [`chequeTask`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeTask.htm) — *information about the order*.
All information about the order items, discounts/surcharges, payments, and more (see the article [*API external fiscal registrars*](CashRegisters.html "External fiscal registrars")).
- [`device`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_ICashRegisterInfo.htm) — *information about the fiscal registrar on which the order is being closed*.
- [`chequeExtensions`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_CashRegisterChequeExtensions.htm) — *additional information about the receipt*.
It stores markup for adding to the beginning and end of the receipt ([`chequeExtensions.BeforeCheque`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_CashRegisterChequeExtensions_BeforeCheque.htm), [`chequeExtensions.AfterCheque`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_CashRegisterChequeExtensions_AfterCheque.htm)).
It also stores the identifier [`chequeExtensions.PastOrderId`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_CashRegisterChequeExtensions_PastOrderId.htm) and the number [`chequeExtensions.PastOrderNumber`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_CashRegisterChequeExtensions_PastOrderNumber.htm) of the order closed in the previous CS.
These fields are filled when returning an order from the previous CS.
- [`viewManager`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_UI_IViewManager.htm) — *window manager*.
It allows displaying a predefined set of dialog windows built into SyrveFront (see the article [*API dialog windows*](ViewManager.html "Dialog windows")).


### 2. [`AfterDoCheckAction`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterDoCheckAction.htm)

[`AfterDoCheckAction()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterDoCheckAction.htm) — a command that is executed after the fiscalization of the receipt.
Its main purpose is to perform final actions after printing the receipt. For example, to add an operation to the queue for uploading to an external system.
The argument [`result`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_Results_PostResult.htm) describes the result of the operation execution on the FR.
[`result.Success = true`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Results_PostResult_Success.htm) — the operation was successful, otherwise — failure.
If the operation was unsuccessful [`result.Success = false`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Results_PostResult_Success.htm), the error text can be seen in [`result.Message`](http://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Device_Results_PostResult_Message.htm).


### 3. [`BeforeXReport`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeXReport.htm)

[`BeforeXReport()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeXReport.htm) — a command that is executed before printing the X-report.
As parameters, the fiscal registrar on which the operation is conducted, [`IViewManager`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_UI_IViewManager.htm "IViewManager") for showing messages or entering data, and the user [`authUser`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Security_IUser.htm) initiating the printing of the X-report are also passed.


### 4. [`AfterXReport`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterXReport.htm)

[`AfterXReport()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterXReport.htm) — a command that is executed after printing the X-report.
The arguments are similar to the command [`AfterDoCheckAction`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterDoCheckAction.htm).


### 5. [`BeforeZReport`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeZReport.htm)

[`BeforeZReport`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_BeforeZReport.htm) — a command that is executed before printing the Z-report.
The parameters passed are: FR, user, and window manager [`IViewManager`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_UI_IViewManager.htm "IViewManager").


### 6. [`AfterPayIn`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterPayIn.htm)

[`AfterPayIn`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterPayIn.htm) — a command that is executed after depositing cash into the register.
The function receives: FR, the response from the fiscal registrar upon performing the deposit, window manager [`IViewManager`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_UI_IViewManager.htm "IViewManager"), and the amount of cash deposited into the register.


### 7. [`AfterPayOut`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterPayOut.htm)

[`AfterPayOut`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor_AfterPayOut.htm) — a command that is executed after withdrawing cash from the register.
The function receives: FR, the response from the fiscal registrar upon performing the withdrawal, window manager [`IViewManager`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_UI_IViewManager.htm "IViewManager"), and the amount of cash withdrawn from the register.

### Additional Interfaces [`IReadonlyChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IReadonlyChequeTaskProcessor.htm) and [`IEditableChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IEditableChequeTaskProcessor.htm)

Along with the above-mentioned interface [`IChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IChequeTaskProcessor.htm), there are also extending interfaces [`IReadonlyChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IReadonlyChequeTaskProcessor.htm) and [`IEditableChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IEditableChequeTaskProcessor.htm), which allow performing specific tasks before executing withdrawals and deposits at the cash register.

They are registered in exactly the same way as the parent interface.
The difference between them is that when using the interface [`IReadonlyChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IReadonlyChequeTaskProcessor.htm), the plugin cannot edit the withdrawal amount during the withdrawal of funds, while using the interface [`IEditableChequeTaskProcessor`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Devices_ChequeTaskProcessor_IEditableChequeTaskProcessor.htm) — it can, due to the parameter [`ref estimatedSum`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ChequeTaskProcessor_IEditableChequeTaskProcessor_BeforePayOutSessionClosed.htm).
This is done so that when closing the cash register, the plugin can adjust the withdrawal amount.