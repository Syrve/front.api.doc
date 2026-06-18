---
title: Extension Capabilities of the Cash Receipt
layout: default
tags: v9 v9preview2

---

In the API V9Preview2, the ability to set and use [`ChequeSale.FiscalTags`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_Tasks_ChequeSale_FiscalTags.htm) for items in the fiscal receipt has been added.

- Tags can be set within the [`IChequeTaskProcessor`](https://syrve.github.io/front.api.doc/v6/en/ChequeTaskProcessor.html) in the operation [`BeforeDoChequeAction()`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_IChequeTaskProcessor_BeforeDoChequeAction.htm)
  [operations of the external fiscal registrar](https://syrve.github.io/front.api.doc/v6/en/CashRegisters.html):
- Tags can be read within the operation [`ICashRegister.DoCheque()`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoCheque.htm)

Additionally, you can obtain the properties of an already processed receipt using the method [`GetDocumentFiscalTags()`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetDocumentFiscalTags.htm), knowing the [`FdNumber`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_Tasks_GetFiscalTagsTask_FdNumber.htm) of the document you are interested in.