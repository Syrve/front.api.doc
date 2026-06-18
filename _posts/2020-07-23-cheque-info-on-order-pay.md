---
title: Added the ability to specify the receipt delivery method when paying for an order in accordance with UK regulations
layout: default
---

Starting from version V7Preview4, you can specify the receipt delivery method for order payment methods:
[`PayOrder`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_PayOrder.htm) and
[`PayOrderAndPayOutOnUser`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_PayOrderAndPayOutOnUser.htm).

The specified methods now accept an optional parameter
[`ChequeAdditionalInfo`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Payments_ChequeAdditionalInfo.htm) `chequeAdditionalInfo`,
which allows you to specify the receipt generation options:

- SMS to the specified phone number
- Email to the specified email address
- Paper receipt