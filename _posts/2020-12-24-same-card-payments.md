---
title: Several Similar Preliminary and External Payments by Bank Cards
layout: default
---

Now, starting from API version V7Preview5, multiple preliminary and external payments of the same type of bank cards can be added to an order.

Initially, multiple payment items with similar bank cards [appeared at the checkout](https://en.syrve.help/articles/#!releasenotes/releasenotes-6-4/a/h2_2065680182) in SyrveFront version 6.4.
At that time, this capability was also supported in the API method [`AddPaymentItem`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_AddPaymentItem.htm).
Since SyrveFront version 7.5, multiple similar payments by bank cards are supported in the preliminary payment window for delivery, as well as in the following API methods:

* [`AddPreliminaryPaymentItem`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_AddPreliminaryPaymentItem.htm)
* [`AddExternalPaymentItem`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_AddExternalPaymentItem.htm)
* [`AddExternalFiscalizedPaymentItem`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_AddExternalFiscalizedPaymentItem.htm)