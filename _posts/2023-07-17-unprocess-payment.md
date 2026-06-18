---
title: Refund of Processed Payments
layout: default
tags: v8preview7 v8
---

Starting from API V8PreviewV7, it became possible to refund processed payments and prepayments using the method [`IOperationService.UnprocessPayment`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_UnprocessPayment.htm).
This may be necessary for scenarios where the payment was initiated, but the fiscal receipt was not printed. Or when the payment was processed using the method [`IOperationService.ProcessPrepay`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_ProcessPrepay.htm) earlier, but now it needs to be refunded.