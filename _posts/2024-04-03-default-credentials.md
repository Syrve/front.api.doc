---
title: Default Account for Front API Plugins
layout: default
tags: v8
---

In API V8, a new method
[`GetDefaultCredentials()`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetDefaultCredentials.htm)
has been introduced to obtain credentials associated with a new user ("Front.Api User").

Thus, there is no need to use built-in accounts or create a new account while trying to obtain `ICredentials`
[by PIN code](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AuthenticateByPin.htm),
if the plugin does not need to perform operations under a specific user.