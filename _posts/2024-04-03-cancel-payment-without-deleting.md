---
title: Interrupting Plugin Payment Processing So That It Is Not Removed from the Order
layout: default
tags: v8
---

Currently, it is possible to interrupt the payment of an order with a plugin type by throwing an exception in the method
[`Pay`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IPaymentProcessor_Pay.htm) and
[`PaySilently`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IPaymentProcessor_PaySilently.htm).

- Throwing [`PaymentActionCancelledException`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Exceptions_PaymentActionCancelledException.htm)
will cancel the order payment quietly without windows.
- Throwing [`PaymentActionFailedException`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Exceptions_PaymentActionFailedException.htm)
(or any other) will show an error window on the UI.

After this, the plugin payment will be marked with the status `FAILED` and will be removed.

In API V8, the specified exceptions have overloads
([#1](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Exceptions_PaymentActionCancelledException__ctor_2.htm),
[#2](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Exceptions_PaymentActionFailedException__ctor_2.htm)),
allowing the creation of an exception with the `bool keepInOrder` flag set to `true`, which will result in keeping the payment, during which the exception was thrown, in the order, if possible (this only applies to payments; prepayments and tips will behave as before).