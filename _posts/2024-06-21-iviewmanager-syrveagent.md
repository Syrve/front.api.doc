---
title: IViewManager for working with the UI SyrveAgent
layout: default
tags: v9
---

A new [`IViewManager`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_UI_IViewManager.htm) has been implemented for working with the user interface of SyrveAgent (ServiceControl).

## Context

When adding buttons to the Windows service menu of SyrveAgent through [`AddButtonToWindowsServiceMenu`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddButtonToWindowsServiceMenu.htm), plugins gain access to IViewManager for displaying dialogs and controls.

## Implemented Features

The following IViewManager methods are available for working with the UI of SyrveAgent:

**Input Dialogs:**
- [`ShowInputDialog`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowInputDialog.htm) — input text, number, or date
- [`ShowExtendedInputDialog`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowExtendedInputDialog.htm) — extended input dialog
- [`ShowKeyboard`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowKeyboard.htm) — on-screen keyboard
- [`ShowExtendedKeyboardDialog`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowExtendedKeyboardDialog.htm) — extended keyboard

**Data Selection and Input:**
- [`ShowChooserPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowChooserPopup.htm) — selection from a list
- [`ShowQuantityChangerPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowQuantityChangerPopup.htm) — change quantity
- [`ShowDateNumpadPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowDateNumpadPopup.htm) — input date
- [`ShowCalendarPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowCalendarPopup.htm) — calendar
- [`ShowDateTimePopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowDateTimePopup.htm) — select date and time

**Information Messages:**
- [`ShowOkPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowOkPopup.htm) — message with OK button
- [`ShowClosePopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowClosePopup.htm) — message with Close button
- [`ShowErrorPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowErrorPopup.htm) — error message

**Confirmation Dialogs:**
- [`ShowYesNoPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowYesNoPopup.htm) — Yes/No
- [`ShowOkCancelPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowOkCancelPopup.htm) — OK/Cancel
- [`ShowRetryCancelPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowRetryCancelPopup.htm) — Retry/Cancel
- [`ShowYesNoCancelPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowYesNoCancelPopup.htm) — Yes/No/Cancel
- [`ShowRetryIgnoreCancelPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowRetryIgnoreCancelPopup.htm) — Retry/Ignore/Cancel

**Permission Checks:**
- [`ShowCheckPermissionPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowCheckPermissionPopup.htm) — check a single permission
- [`ShowCheckPermissionsPopup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ShowCheckPermissionsPopup.htm) — check multiple permissions

**Other:**
- [`ChangeProgressBarMessage`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ChangeProgressBarMessage.htm) — change progress bar text

## Example Usage

```csharp
PluginContext.Operations.AddButtonToWindowsServiceMenu("Plugin Settings", (vm) =>
{
    var input = vm.ShowInputDialog("Enter value", InputDialogTypes.Number, null, "OK", "Cancel");
    if (input != null)
    {
        vm.ShowOkPopup("Setting saved", $"Value: {input}");
    }
});
```

This allows plugins to create a full-fledged user interface for working through the Windows service SyrveAgent without the need for SyrveFront.