---
title: Printing on a Custom Printer
layout: default
tags: v8preview7 v8
---

In the V8Preview7 API, a new method [`GetPrintingDeviceInfos`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPrintingDeviceInfos.htm) has been added, which returns a list of objects with the interface [`PrintingDeviceInfo`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_IPrintingDeviceInfo.htm).

This interface contains two fields: [`Id`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Common_IEntity_Id.htm) - a unique Id for the printing device and [`FriendlyName`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_IPrintingDeviceInfo_FriendlyName.htm) - set in Syrve Office under Administration => Equipment Setup. The [`FriendlyName`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Device_IPrintingDeviceInfo_FriendlyName.htm) is created for the convenience of plugin developers, making it easy to identify which printing device is being worked with.

The list of devices returned by [`GetPrintingDeviceInfos`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetPrintingDeviceInfos.htm) can include not only printers but also fiscal registrars that have printing capabilities. This list may contain devices not only from the current restaurant group but also from others, as well as those that have not been assigned to any specific group.

Printing a document on any of these printers is possible using the method [`Print`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_Print.htm).