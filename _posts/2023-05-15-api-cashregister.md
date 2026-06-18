---
title: Working with the fiscal register from API V8Preview6
layout: default
tags: v8preview6 v8
---

In API V8Preview6, methods have been added for direct interaction with the FR.

Opening a cash register session on the FR
[`OpenCashRegisterSession`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_OpenCashRegisterSession.htm)
Supported only if the license includes module 21052601. For correct operation, the device must be running and the session on the device must be closed.
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.

Closing a cash register session on the FR (printing Z report)
[`DoZReport`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_DoZReport.htm)
Supported only if the license includes module 21052601. For correct operation, the device must be running and the session on the device must be closed.
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.
If the parameter [`printCashRegisterTape`] is set, the daily journal will be printed along with the Z report.

Opening the cash drawer
[`CashRegisterOpenDrawer`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterOpenDrawer.htm)
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.
In this version, only the opening of the cash drawer connected to the FR is supported; working with an external cash drawer is not supported.

Getting the current status of the FR
[`GetCashRegisterStatus`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetCashRegisterStatus.htm)
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.
The method takes a list of [`CashRegisterStatusField`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Tasks_CashRegisterStatusField.htm)
and fills the properties of the returned object [`CashRegisterStatus`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Results_CashRegisterStatus.htm) corresponding to those passed in the list.
When an empty list is passed, the default object [`CashRegisterStatus`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Results_CashRegisterStatus.htm) is returned.

Returns additional supported operations
[`GetQueryInfo`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetQueryInfo.htm)
Returns additional supported operations [`QueryInfoResult.SupportedCommands`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_QueryInfoResult_SupportedCommands.htm)
that can be called using the method [`CashRegisterDirectIO`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterDirectIO.htm).

Performing an additional operation
[`CashRegisterDirectIO`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterDirectIO.htm)
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.
Allows executing an additional operation; you need to pass the name of the additional operation in the parameter [`CommandExecute`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Tasks_CommandExecute.htm)
and the parameter values [`Parameters`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Tasks_CommandExecute_Parameters.htm).
This method is used to perform operations specific to a particular model of FR that do not correspond to any method of the general interface [`ICashRegister`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Devices_ICashRegister.htm).

Starting the FR
[`CashRegisterStart`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterStart.htm)

Stopping the FR
[`CashRegisterStop`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterStop.htm)
Devices are started when SyrveFront starts and stopped when SyrveFront shuts down (if auto-start is enabled in the device settings).
The start and stop commands for the FR are needed to stop the device and free the COM port or another port occupied by the device, and then restart the device without restarting SyrveFront.

Checking the marking code
[`CheckFfd12Marking`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CheckFfd12Marking.htm)
To perform the operation, the user must have the permission CAN_EXECUTE_FISCAL_REGISTER_COMMANDS.
Checks the marking code in FFD 1.2 format for the receipt item [`ChequeSale`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeSale.htm).
The parameter must have a non-empty property [`Ffd12`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Tasks_ChequeSale_Ffd12.htm).