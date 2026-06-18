---
title: EInvoice API - handlers in SamplePlugin for development
layout: default
tags: v9preview6 v9
---

**Applicable only for the United Kingdom.**

Stub handlers for working with electronic invoices (E-Invoice) have been added to SamplePlugin, intended for development and testing.

### Added Handlers

**GetEInvoiceNumberHandler** — simulates the retrieval of the invoice number and its transmission to the Front. During development, a popup window appears where the invoice number needs to be entered manually.

**ConfirmEInvoiceNumberProcessedHandler** — simulates sending confirmation of whether the invoice number was successfully used.

To pay for an order as an E-Invoice, there must be exactly one subscription for both notifications: [`GetEInvoiceNumber`](https://syrve.github.io/front.api.sdk/v9/html/E_Resto_Front_Api_INotificationService_GetEInvoiceNumber.htm) and [`ConfirmEInvoiceNumberProcessed`](https://syrve.github.io/front.api.sdk/v9/html/E_Resto_Front_Api_INotificationService_ConfirmEInvoiceNumberProcessed.htm). These stub handlers allow testing E-Invoice functionality without real integration.

### See also

* [Getting the invoice number via API](https://syrve.github.io/front.api.doc/2025/06/20/get-invoice-number-from-api.html)
* [`INotificationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_INotificationService.htm)