---
title: Payment Screen
layout: default
tags: v7
permalink: /v7/en/ActionOnPaymentScreenView.html
---
Buttons can be added to the payment screen that can perform operations using the current order object and also change their state.

## How does it look in SyrveFront?

For example, here is how the button *“SamplePlugin: Show OK popup”* looks, added by the SamplePlugin from the SDK.

![ButtonOnPaymentScreenView](../../img/actionOnPaymentScreenView/buttonOnPaymentScreen.png)


Suppose the plugin shows a window with a message (see the article [*API Dialogs*](../../v6/en/ViewManager.html "Dialogs")).

![ButtonOnPaymentScreenView_Click](../../img/actionOnPaymentScreenView/buttonOnPaymentScreenClick.png)

The plugin can add several buttons to the payment screen at once.


For example, using the SamplePlugin SDK, 2 buttons were added: *“SamplePlugin: Show OK popup”* and *“SamplePlugin: Show input dialog”*.

![ButtonsOnPaymentScreenView](../../img/actionOnPaymentScreenView/buttonsOnPaymentScreen.png)


There may be a situation where there is not enough space for the buttons. In this case, instead of the buttons that did not fit, the button *“ADDITIONAL”* will appear.

![AdditionalButtonOnPaymentScreen](../../img/actionOnPaymentScreenView/additionalButtonOnPaymentScreen.png)

If there is only one button, the button *“ADDITIONAL”* will not appear in any case.

Different plugins can add their own buttons.

When the button *“ADDITIONAL”* is pressed, a list of all the buttons that did not fit will be displayed.

![ButtonsOnPaymentScreenViewPopup](../../img/actionOnPaymentScreenView/buttonsOnPaymentScreenPopup.png)


## How to add your own extensions?

##### Step 1: Register a handler for the payment screen:

```cs
// Registering an action on the payment screen
subscription = PluginContext.Operations.AddButtonToPaymentScreen("SamplePlugin: Show ok popup", false, true, ShowOkPopupOnPaymentScreen);
```

The function for registering an operation on the payment screen [`AddButtonToPaymentScreen()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_AddButtonToPaymentScreen.htm) takes 5 arguments:

- `string caption` — the name of the button, displayed on the UI.
- `bool isChecked` — whether the button is checked.
- `bool isEnabled` — whether the button is available for pressing.
- `Action<(IOrder order, IOperationService os, IViewManager vm, (Guid buttonId, string caption, bool isChecked, string iconGeometry) state)> callback` - the function that will be called when the button is pressed.
- `string iconGeometry` — the image of the button (see [`syntax`](https://docs.microsoft.com/en-us/dotnet/desktop/wpf/graphics-multimedia/path-markup-syntax?view=netframeworkdesktop-4.8)).

The button press function takes the order object [`IOrder`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IOrder.htm), an instance of [`IViewManager`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_UI_IViewManager.htm) for showing windows, as well as the current state of the button - `(Guid buttonId, string caption, bool isChecked, string iconGeometry) state`.

##### Step 2. Describe the handler for the added button:

```cs
private void ShowOkPopupOnPaymentScreen((IOrder order, IOperationService os, IViewManager vm, (Guid buttonId, string caption, bool isChecked, string iconGeometry) state) info)
{
    info.vm.ShowOkPopup("Test Window", "Message displayed using SamplePlugin.");
}
```

Examples of implementations can be found in the SDK SamplePlugin project in the `ButtonsTester` class.


## How to update the button state?

You can update the state of a previously added button at any time using the function [`UpdatePaymentScreenButtonState()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_UpdatePaymentScreenButtonState.htm), which takes 5 arguments:

- `Guid buttonId` — the identifier of the button, which can be obtained from the return value of the function [`AddButtonToPaymentScreen()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_AddButtonToPaymentScreen.htm).
- `string caption` — an optional argument. If specified, the button's name will be updated.
- `bool? isChecked` — an optional argument. If specified, the button's state will be updated - whether it is checked or not.
- `bool? isEnabled` — an optional argument. If specified, the button's state will be updated - whether it is available for pressing or not.
- `string iconGeometry` — an optional argument. If specified, the image on the button will be updated.

To track changes on the payment screen, you can subscribe to the event [`PaymentScreenUpdated`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_PaymentScreenUpdated.htm). The event is triggered when a payment type is added, changed, or removed, when the payment amount is changed, as well as when an EInvoice is added or removed. This event has 2 arguments:

- `PaymentScreenUpdatedContext context` - the current state of the payment screen for the order.
- `IViewManager vm` - an instance of [`IViewManager`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_UI_IViewManager.htm) for showing windows.