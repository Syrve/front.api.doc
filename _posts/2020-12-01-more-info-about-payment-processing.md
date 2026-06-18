---
title: More Information Added to Plugin Payment Methods
layout: default
---

In V7Preview5, the methods
[`Pay`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IPaymentProcessor_Pay.htm) and
[`PaySilently`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IPaymentProcessor_PaySilently.htm)
have had several arguments replaced.

Now, in the `Pay` method, instead of `Guid paymentTypeId`, an `IPaymentItem paymentItem` is received.
And in the `PaySilently` method, instead of `Guid orderId`, `Guid paymentTypeId`, `IOrder order`, `IPaymentItem paymentItem` are received.
Thus, when performing a plugin payment, when SyrveFront hands control to one of the specified methods in the plugin, it is possible to determine whether the payment is being processed at the order closure or a prepayment is being made: the `IPaymentItem paymentItem` has the property
[`IsPrepay`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Payments_IPaymentItem_IsPrepay.htm) available.