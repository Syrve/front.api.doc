---
title: Adding a Prepayment to an Order with Subsequent Conversion to Prepayment
layout: default
---
The ability to convert a prepayment into a prepayment at the initiative of the plugin has been added, using the method [`IOperationService.ProcessPrepay`](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_ProcessPrepay.htm).
For this, the payment must be processed externally or support Silent payment.
For more details, see the article [Payment Actions]({{ site.baseurl }}/v6/en/Payments).