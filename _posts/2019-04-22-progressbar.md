---
title: Changes in IViewManager and IProgressBar
layout: default
---
Starting from V6/V6Preview5, the object of type [`IProgressBar`](https://syrve.github.io/front.api.sdk/v5/html/T_Resto_Front_Api_V5_UI_IProgressBar.htm) is replaced by the method `IViewManager.ChangeProgressBarMessage(string message)`.

As a consequence, in those operations where `IProgressBar` was previously passed, `IViewManager` will now be passed instead. In all operations listed below, user interaction in the standard SyrveFront UI will become possible:

Operations with the ability to cancel actions:
- [`INotificationService.SubscribeOnBeforeServiceCheque`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnBeforeServiceCheque.htm)
- [`INotificationService.SubscribeOnBeforeOrderBill`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnBeforeOrderBill.htm)
- [`INotificationService.SubscribeOnBeforeDeletePrintedItem`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnBeforeDeletePrintedItem.htm)
- [`INotificationService.SubscribeOnBeforeDeleteOrder`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnBeforeDeleteOrder.htm)


Observer operations:
- [`INotificationService.SubscribeOnNavigatingToPaymentScreen`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnNavigatingToPaymentScreen.htm)
- [`INotificationService.SubscribeOnCafeSessionOpening`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnCafeSessionOpening.htm)
- [`INotificationService.SubscribeOnCafeSessionClosing`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_INotificationService_SubscribeOnCafeSessionClosing.htm)

Buttons:
- [`Button`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_UI_Button__ctor.htm)
- [`ButtonOnClosedOrderView `](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_UI_ButtonOnClosedOrderView__ctor.htm)
- [`ButtonOnPastOrderView `](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_UI_ButtonOnPastOrderView__ctor.htm)