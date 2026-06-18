---
title: Added methods called before and after opening a shift on the FR
layout: default
tags: v8

---


In the interface [`IChequeTaskProcessor`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Devices_IChequeTaskProcessor.htm)
two methods have been added: [`BeforeOpenSession`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Devices_IChequeTaskProcessor_BeforeOpenSession.htm)
and [`AfterOpenSession`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Devices_IChequeTaskProcessor_AfterOpenSession.htm).
These methods are called before and after opening a shift on the Fiscal Registrar, respectively, for all plugins implementing the `IChequeTaskProcessor` interface.
If one of the subscribers throws an exception, the methods for other subscribers are not called, and the entire shift opening operation fails with an error.