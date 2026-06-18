---
title: Navigation to Order by Plugin Initiative
layout: default
tags: v8
---

In the V8 API, the first step has been made towards the ability to navigate between screens in SyrveFront by plugin initiative.
Currently, only navigation to an order via plugin buttons or from the order editing screen is supported.

A new method,
[`NavigateToOrderAfterOperation`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_UI_IViewManager_NavigateToOrderAfterOperation.htm),
has been added to [`IViewManager`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_UI_IViewManager.htm).

It can be called in the view manager that comes to the plugin when pressing the plugin buttons:

- on ADD - Additions —
[`AddButtonToPluginsMenu`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddButtonToPluginsMenu.htm)
- on the closed order screen —
[`AddButtonToClosedOrderScreen`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddButtonToClosedOrderScreen.htm)
- on the screen for returning orders from closed cash shifts —
[`AddButtonToProductsReturnScreen`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddButtonToProductsReturnScreen.htm)
- on the order editing screen —
[`AddButtonToOrderEditScreen`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_AddButtonToOrderEditScreen.htm)

As well as in the view manager that comes to the plugin when editing from the API of the currently open order on the front:

- call inside
[`TryEditCurrentOrder`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryEditCurrentOrder.htm)

Navigation is only possible to an open order.
When the method is called, the corresponding rights of the currently logged-in employee on the front are checked.
These are the same rights that are checked when navigating by pressing buttons on the front itself.
Navigation to delivery orders is currently not possible.