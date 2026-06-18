---
title: Buttons on the Document Print Screen
layout: default
tags: v9preview1 v9

---

In the API V9Preview1, the ability to add buttons to the document print screen on the front end has been introduced, allowing plugins to invoke their own windows.


A method [`AddButtonToDocumentsScreen`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_AddButtonToDocumentsScreen.htm) has been added with the following parameters:

* `caption` — button text,
* `iconGeometry` — icon in [Path Markup](https://docs.microsoft.com/en-us/dotnet/desktop/wpf/graphics-multimedia/path-markup-syntax?view=netframeworkdesktop-4.8) format (can be without an icon),
* `callback` — button click handler, where dialog windows can be shown and changes can be made.

In the API V9Preview1, a new type [`IDocument`](https://syrve.github.io/front.api.sdk/v9/html/Properties_T_Resto_Front_Api_Data_Documents_IDocument.htm) has also been added, which transmits the document type and number when the button is clicked.

