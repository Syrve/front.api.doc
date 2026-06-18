---
title: When returning orders from closed cash shifts, the order identifier has become available
layout: default
---

In V7Preview5, a new argument `Nullable<Guid> orderId` was added to the method
[`ReturnPaymentWithoutOrder`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IPaymentProcessor_ReturnPaymentWithoutOrder.htm).

This method is implemented in the plugin code and is called from SyrveFront when an attempt is made to return an order that was paid with a plugin type in a cash shift that is currently closed.
When returning items independently of orders, the specified argument is equal to `null`.
You can read more about returning orders from closed cash shifts in the article ["Returning Goods"](https://en.syrve.help/smart/project-front/topic-38).
More about the `ReturnPaymentWithoutOrder` method can be found in the article ["External Payment Types"](https://syrve.github.io/front.api.doc/v6/en/PaymentProcessor.html), in the "Payment Return Methods" section.