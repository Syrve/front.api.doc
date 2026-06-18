---
title: Notification of Deletion of Non-Printed Items and Current User
layout: default
---

In API version V7, we added a notification for the deletion of non-printed items
[`BeforeDeleteNonPrintedItems`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeDeleteNonPrintedItems.htm),
and also passed the current user responsible for the operation being performed into certain events.

The deletion of non-printed items can be interrupted by throwing `OperationCanceledException` in the handler.
The notification is generated both when attempting to delete an item from the SyrveFront UI and when attempting to delete via the API.

Notifications and methods that now accept the current
[user](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Security_IUser.htm)
performing a specific operation:

- [`BeforeOrderBill`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeOrderBill.htm)
— pre-check, printing a duplicate of the order pre-check;
- [`OrderBillCancelled`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_OrderBillCancelled.htm)
— cancellation of the order pre-check;
- [`BeforeDeleteOrder`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeDeleteOrder.htm)
— deletion of the order;
- [`OrderSplittedByCashRegisters`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_OrderSplittedByCashRegisters.htm)
— splitting the order into several cash registers;
- [`OrderStorned`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_OrderStorned.htm)
— cancellation of the order;
- [`BeforeDeletePrintedItems`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeDeletePrintedItems.htm)
— deletion of printed items in the order;
- [`BeforeDeleteNonPrintedItems`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeDeleteNonPrintedItems.htm)
— deletion of non-printed items in the order;
- [`ICashRegister.DoZReport`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Devices_ICashRegister_DoZReport.htm)
— printing the Z-report during the closing of the cash shift on the plugin cash register;
- [`ICashRegister.DoXReport`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Devices_ICashRegister_DoXReport.htm)
— printing the X-report on the plugin cash register;
- [`ICashRegister.DoOpenSession`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Devices_ICashRegister_DoOpenSession.htm)
— opening a cash shift on the plugin cash register;
- [`ICashRegister.OpenDrawer`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Devices_ICashRegister_OpenDrawer.htm)
— opening the cash drawer on the plugin cash register.