---
title: Added Cash Register Parameter
layout: default
---
The property `IsRegisterStatusSupported` has been added to [`CashRegisterDriverParameters`](http://syrve.github.io/front.api.sdk/v6/html/Properties_T_Resto_Front_Api_Data_Device_Settings_CashRegisterDriverParameters.htm).
If `IsRegisterStatusSupported = true`, SyrveFront will periodically call [`ICashRegister.GetCashRegisterStatus()`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Devices_ICashRegister_GetCashRegisterStatus.htm) with the [fields](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Device_Tasks_CashRegisterStatusField.htm) `SessionStatus` and `RestaurantMode`.
The results of the call will be displayed in the SyrveFront tray.