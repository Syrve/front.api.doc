---
title: Payments Processed or Fiscalized as Discounts
layout: default
tags: v8
---

The V8 API has introduced the ability to distinguish discount payments.

Previously, we wrote a
[note]({{ site.baseurl }}/2022/03/30/payment-discounts.html)
about payments processed as discounts. Now, there are payments that are fiscalized as discounts. Such payments are also non-fiscal and are fiscalized on the FR side not as payments, but as discounts by reducing the cost of dishes. However, in the server OLAP reports, they still appear not as discounts, but as regular non-fiscal payments (whereas payments processed as discounts pretend to be discounts and appear as such in OLAP reports as well).

Thus, our API has undergone the following changes:

- The payment type property `IPaymentType.IsDiscount` has been removed. In its place, two properties have been added:
	- [`IPaymentType.ProcessAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentType_ProcessAsDiscount.htm)
— indicates whether the payment type is processed as a discount.
	- [`IPaymentType.FiscalizeAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentType_FiscalizeAsDiscount.htm)
— indicates whether the payment type is fiscalized as a discount.
- The order payment item `IPaymentItem` has been added with two properties:
	- [`IPaymentItem.IsProcessedAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentItem_IsProcessedAsDiscount.htm)
— indicates whether this payment was processed as a discount. This property only makes sense for prepayments:
[`IPaymentItem.IsPrepay`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentItem_IsPrepay.htm).
For regular payments, the corresponding payment type property should be used:
[`IPaymentType.ProcessAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentType_ProcessAsDiscount.htm).
	- [`IPaymentItem.IsFiscalizedAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentItem_IsFiscalizedAsDiscount.htm)
— indicates whether this payment was fiscalized as a discount. This property only makes sense for prepayments:
[`IPaymentItem.IsPrepay`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentItem_IsPrepay.htm).
For regular payments, the corresponding payment type property should be used:
[`IPaymentType.FiscalizeAsDiscount`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Payments_IPaymentType_FiscalizeAsDiscount.htm).
- The order discount item `IDiscountItem` has been added with a new property
[`IDiscountItem.DiscountPaymentItem`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDiscountItem_DiscountPaymentItem.htm)
— the payment item from the list
[`IOrder.Payments`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_Payments.htm),
processed or fiscalized as a discount. If the discount is not payment-related, this property is `null`.
- The list of payment discounts is still located in
[`IOrder.PaymentDiscounts`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IOrder_PaymentDiscounts.htm).