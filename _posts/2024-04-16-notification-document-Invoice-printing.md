---
title: Added notification for printing reports with the ability to extend the content of the printed document.
layout: default
tags: v9preview1 v9

---

The API V9Preview1 has added functionality for inserting XML markup into the report before printing, allowing plugins to extend the content of the printed document.


In [`INotificationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_INotificationService.htm), a notification [`DocumentInvoicePrinting`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_DocumentInvoicePrinting.htm) has been added with the following parameters:

[`IDocument`](https://syrve.github.io/front.api.sdk/v9/html/Properties_T_Resto_Front_Api_Data_Documents_IDocument.htm) - Passes the type and number of the printed document.

[`ChequeExtensions`](ChequeExtensions) - Used to insert XML markup into the corresponding sections of the document (BeforeHeader, AfterHeader, BeforeFooter, AfterFooter).