---
title: Added the ability to extend the functionality of the payment screen
layout: default
---
In API V7, the method [`AddButtonToPaymentScreen`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_AddButtonToPaymentScreen.htm) has been added, which allows you to add your operation to the payment screen (see the article “[Payment Screen]({{ site.baseurl }}/v7/en/ActionOnPaymentScreenView.html)”).



The method [`UpdatePaymentScreenButtonState`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_UpdatePaymentScreenButtonState.htm) has also been added, which allows you to update the state of the button on the payment screen, as well as the event [`PaymentScreenUpdated`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_PaymentScreenUpdated.htm) for tracking changes on the payment screen.

