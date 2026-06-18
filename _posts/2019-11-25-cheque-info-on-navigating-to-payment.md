---
title: Added the ability to choose the receipt sending method in accordance with Federal Law-54
layout: default
---

Starting from V7, when navigating to the payment screen, it will be possible to specify the method of receipt generation in accordance with Federal Law-54 (relevant only for the United Kingdom).

An additional parameter has been added to the [OnNavigatingToPaymentScreen](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_INotificationService_SubscribeOnNavigatingToPaymentScreen.htm) event — context ([INavigatingToPaymentScreenOperationContext](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_OperationContexts_INavigatingToPaymentScreenOperationContext.htm)), allowing to specify receipt generation options ([ChequeAdditionalInfo](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Payments_ChequeAdditionalInfo.htm)):

- SMS to the specified phone number
- Email to the specified email address
- Paper receipt

After transitioning to the payment screen, the cashier will be able to change the parameters of the receipt set by the plugin.