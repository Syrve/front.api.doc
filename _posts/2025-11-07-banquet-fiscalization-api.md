---
title: Fiscalization of Banquet Order Payments via API
layout: default
tags: v9
---

The ability to fiscalize and pay for banquet orders via API has been added, ensuring that the API behavior aligns with the capabilities of the UI Front.

Previously, errors occurred when working with banquet orders via API. Now, the behavior for banquets corresponds to the capabilities of the UI Front:

* When calling [`PrintFiscalChequeBeforePaymentOrder`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_PrintFiscalChequeBeforePaymentOrder.htm) for a non-fiscalized banquet with a sufficient payment amount, the order transitions to pre-check and is fiscalized.
* A subsequent call to [`PayOrder`](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_IOperationService_PayOrder.htm) results in the order being closed.
* For already fiscalized banquets, calling [`PayOrder`](https://syrve.github.io/front.api.sdk/v9/html/Overload_Resto_Front_Api_IOperationService_PayOrder.htm) successfully closes the order.

### See also

* [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm)
* [IOrder](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IOrder.htm)