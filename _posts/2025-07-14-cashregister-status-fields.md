---
title: Cash Register Status Fields and Fiscal Module
layout: default
tags: v9
---
Fields have been added and clarified in [`CashRegisterStatusField`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_CashRegisterStatusField.htm) for a more accurate representation of information about the cash register and fiscal module.

**New fields related to the cash register:**

- [`SerialNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_SerialNumber.htm) — the serial (factory) number of the cash register, assigned by the manufacturer. Remains constant throughout the device's lifetime
- [`RegistrationNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_RegistrationNumber.htm) — the registration number of the cash register, assigned upon registration with the tax authority. May change upon re-registration
- [`FiscalModuleSerialNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_FiscalModuleSerialNumber.htm) — the serial number of the fiscal module, assigned by the manufacturer of the cryptographic device
- [`FiscalModuleActivationDate`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_FiscalModuleActivationDate.htm) — the activation date of the current fiscal module (usually corresponds to the date of fiscalization)
- [`FiscalModuleExpirationDate`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_FiscalModuleExpirationDate.htm) — the expiration date of the fiscal module
- [`FiscalModuleWarnings`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_FiscalModuleWarnings.htm) — a list of warnings about the status of the fiscal module (non-blocking), see [`FiscalModuleWarningCode`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_FiscalModuleWarningCode.htm)
- [`FiscalModuleErrors`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_CashRegisterStatusField_FiscalModuleErrors.htm) — a list of errors regarding the status of the fiscal module (blocking further operation), see [`FiscalModuleErrorCode`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_FiscalModuleErrorCode.htm)

This allows integrators to obtain complete and unambiguous information about the status of the cash register and fiscal module for service maintenance, diagnostics, and compliance with tax legislation.