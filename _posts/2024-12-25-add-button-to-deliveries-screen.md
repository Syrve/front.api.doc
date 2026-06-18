---
title: Ability to Add Buttons to the Delivery Orders Screen
layout: default
tags: v9preview4 v9

---

The API V9Preview4 has introduced the ability to add buttons to the delivery orders screen, allowing plugins to display their own windows.


A method [`AddButtonToDeliveriesScreen`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddButtonToDeliveriesScreen.htm) has been added with the following parameters:

* `string caption` — button title,
* `bool isChecked` — whether the button is checked,
* `bool isEnabled` — whether the button is enabled for clicking,
* `Action<(IViewManager vm, (Guid , string , bool , string ) state)> callback` — button click handler, where dialog windows can be displayed and changes can be made,
* `iconGeometry` — icon in [Path Markup](https://docs.microsoft.com/en-us/dotnet/desktop/wpf/graphics-multimedia/path-markup-syntax?view=netframeworkdesktop-4.8) format (optional argument).

The button click handler takes an instance of [`IViewManager`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_UI_IViewManager.htm) for displaying windows, as well as the current state of the button - `(Guid buttonId, string caption, bool isChecked, string iconGeometry) state`.