---
title: Renaming GetPaymentSystemName to GetPaymentSystemKey
layout: default
---

In the API V7, the method `GetPaymentSystemName` has been renamed to [`GetPaymentSystemKey`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetPaymentSystemKey.htm) to eliminate semantic contradictions. This method returns the key [`IPaymentProcessor.PaymentSystemKey`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_IPaymentProcessor_PaymentSystemKey.htm) with which the payment system is registered in Syrve.