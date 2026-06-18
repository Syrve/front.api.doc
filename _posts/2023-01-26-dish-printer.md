---
title: Added the ability to select a dish printer
layout: default
tags: v8
---

Starting from API V8, it is now possible to obtain a dish printer.

The dish printer can be obtained through [`IOperationService`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_IOperationService.htm) using the method [`TryGetDishPrinter`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetDishPrinter.htm).

For each section ([`IRestaurantSection`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Organization_Sections_IRestaurantSection.htm)), you can obtain a separate dish printer.
If no section is specified for which to obtain the dish printer, an attempt will be made to get the dish printer for the default restaurant table section.