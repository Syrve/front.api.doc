---
title: Improved Details Field in PaymentActionFailedException
layout: default
tags: v9preview4 v9
---
Now the [`Details`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Exceptions_PaymentActionFailedException_Details.htm) field of the [`PaymentActionFailedException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_PaymentActionFailedException.htm) exception is correctly populated in all cases.

Previously, when calling certain methods, such as [`StornoOrder`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_StornoOrder.htm) or [`PayOrderAndPayOutOnUser`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_PayOrderAndPayOutOnUser.htm), this field could remain empty. Now the exception always contains a detailed description of the issue that occurred.

