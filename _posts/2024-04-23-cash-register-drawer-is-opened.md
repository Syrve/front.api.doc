---
title: Cash Drawer Openness Status
layout: default
tags: v8
---

A new method has been added to the V8 API
[`CashRegisterDrawerIsOpened()`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_CashRegisterDrawerIsOpened.htm)
to get the openness status of the cash drawer passed to the method [`ICashRegisterInfo`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_ICashRegisterInfo.htm).

The command returns `true` when the cash drawer is open, `false` when it is closed.