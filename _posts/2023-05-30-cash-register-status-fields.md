---
title: Adding New Features to GetCashRegisterStatus
layout: default
---

In API V8Preview6, the ability to obtain additional properties via [`IOperationService.GetCashRegisterStatus`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetCashRegisterStatus.htm) has been added.

Newly added fields:
* [`SerialNumber`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_SerialNumber.htm) - Serial number of the cash register
* [`SessionNumber`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_SessionNumber.htm) - Current session number
* [`RefundsCount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_RefundsCount.htm) - Number of refunds for the shift
* [`RefundsSum`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_RefundsSum.htm) - Total refunds for the shift
* [`CancelCount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_CancelCount.htm) - Number of cancellations for the shift
* [`CancelSum`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_CancelSum.htm) - Total cancellations for the shift
* [`SalesCount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_SalesCount.htm) - Number of sales for the shift
* [`SalesSum`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_SalesSum.htm) - Total sales for the shift
* [`SalesSumTotal`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_SalesSumTotal.htm) - Overall total sales of the cash register
* [`CashPaymentSum`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_CashPaymentSum.htm) - Total cash sales of the cash register for the shift
* [`NonCashPaymentsSum`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Results_CashRegisterStatus_NonCashPaymentsSum.htm) - Total non-cash sales of the cash register for the shift

To obtain data, you need to pass additional values corresponding to the required data in [`GetCashRegisterStatusTask.StatusFields`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_Tasks_GetCashRegisterStatusTask_StatusFields.htm).
A list of all possible values can be found in [`CashRegisterStatusField`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_Tasks_CashRegisterStatusField.htm).