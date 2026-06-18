---
title: Changing the Order of the ICredentials Parameter in IOperationService Methods
layout: default
tags: v8preview7 v8
---

In the V8Preview7 API, to unify with [`OperationServiceExtensions`](https://syrve.github.io/front.api.sdk/v8/html/Methods_T_Resto_Front_Api_Extensions_OperationServiceExtensions.htm), where the parameter of type [`ICredentials`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Security_ICredentials.htm) is the last parameter without a default value, the methods of the [`IOperationService`](https://syrve.github.io/front.api.sdk/v8/html/Methods_T_Resto_Front_Api_IOperationService.htm) interface now pass this parameter last.

Example of the change:
`os.DeteteOrder(auth, order)` => `os.DeteteOrder(order, auth)`