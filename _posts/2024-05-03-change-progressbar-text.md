---
title: Changing Text on the Progress Bar
layout: default
tags: v9 v9preview2

---

In the API V9Preview2, the ability to change the text on the progress bar has been added.
- When performing [external fiscal register operations](https://syrve.github.io/front.api.doc/v6/en/CashRegisters.html):
  - [`DoOpenSession`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoOpenSession.htm): triggers when opening a cash shift;
  - [`DoXReport`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoXReport.htm): triggers when opening a cash shift and when printing an X-report;
  - [`DoZReport`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoZReport.htm): triggers when closing a cash shift;
  - [`DoCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoCheque.htm): triggers when printing a receipt, including during the closing of a cash shift if there are open orders that need to be closed. During payment to the courier and when changing the payment type of the order. Also during various prepayments and cancellations;
  - [`DoPayIn`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoPayIn.htm) and [`DoPayOut`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoPayOut.htm): withdrawal and deposit of funds;
  - [`OpenDrawer`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_OpenDrawer.htm): opening the cash drawer;
  - [`DoBillCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Devices_ICashRegister_DoBillCheque.htm): printing a pre-receipt if it is printed by the fiscal register.
- In [extensions for the fiscal register](https://syrve.github.io/front.api.doc/v6/en/ChequeTaskProcessor.html): all methods of [`IChequeTaskProcessor`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Devices_IChequeTaskProcessor.htm).

Now, all these methods receive an [`IViewManager`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_UI_IViewManager.htm) with the option to call the method [`ChangeProgressBarMessage`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_UI_IViewManager_ChangeProgressBarMessage.htm).