---
title: Printing a Sales Receipt via PastOrder
layout: default
tags: v9preview1 v9
---

In Api V9Preview1, the ability to print a sales receipt via [`PastOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_PastOrder.htm) has been added.

For this, the class [`PastOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_PastOrder.htm) has been updated with the field [`CafeSessionId`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_PastOrder_CafeSessionId.htm), and the class [`PastOrderItem`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_PastOrderItem.htm) has been updated with the fields [`VatRate`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_PastOrderItem_VatRate.htm) and [`VatSum`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_PastOrderItem_VatSum.htm).

To print a sales receipt, you can use the new operation [`PrintCashMemoCheque`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_PrintCashMemoCheque.htm). If you simply need to obtain the receipt layout, taking into account the settings of the selected printing device (if specified), you can use the operation [`GetCashMemoMarkup`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetCashMemoMarkup.htm).