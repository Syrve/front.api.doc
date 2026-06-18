---
title: Editing an Order Before Checkout
layout: default
---

Starting from API V7Preview5, it became possible to edit an order directly before checkout.

Before the order is transferred to checkout, a notification is triggered
[`BeforeOrderBill`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_BeforeOrderBill.htm).
Previously, it allowed canceling the transfer of the order to the status
[`Bill`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_OrderStatus.htm)
by generating an `OperationCanceledException` in the corresponding subscriber.
It also allowed interaction with the user (when possible) through
[`IViewManager`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_UI_IViewManager.htm),
showing various windows in SyrveFront.

Now, in addition to everything else, the ability to change the order through
[`IOperationService`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_IOperationService.htm) has been added,
which has become available in the notification arguments.
Thus, before finalizing the cost, you can edit the composition of dishes or discounts in the order.