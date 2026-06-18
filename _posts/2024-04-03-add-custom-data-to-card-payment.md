---
title: User Data in Payments with Non-Integrated Bank Cards
layout: default
tags: v9preview1 v9
---

In the API V9Preview1, a new `nullable` field
[`CustomData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Payments_CardPaymentItemAdditionalData_CustomData.htm)
limited to 5000 characters has been added to the class
[`CardPaymentItemAdditionalData`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Payments_CardPaymentItemAdditionalData.htm).
Filling the fields of `CardPaymentItemAdditionalData` now occurs through a
[constructor](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Data_Payments_CardPaymentItemAdditionalData__ctor.htm)
with 2 arguments:

```
public CardPaymentItemAdditionalData([CanBeNull] string cardNumber, [CanBeNull] string customData = null)
{...}
```

A small example of filling and reading `CustomData`:

```
/// <summary>
/// Adding an externally processed card payment.
/// </summary>
private void AddCardExternalProcessedPayment()
{
    const bool isProcessed = true;
    var order = PluginContext.Operations.GetOrders().Last(o => o.Status == OrderStatus.New);
    var paymentType = PluginContext.Operations.GetPaymentTypes().First(x => x.Kind == PaymentTypeKind.Card && x.Name.ToUpper() == "VISA");
    var additionalData = new CardPaymentItemAdditionalData("123456", "0987654321");
    var credentials = PluginContext.Operations.GetDefaultCredentials();
    var paymentItem = PluginContext.Operations.AddExternalPaymentItem(order.ResultSum / 2, isProcessed, additionalData, null, paymentType, order, credentials);

    MessageBox.Show(((CardPaymentItemAdditionalData)paymentItem.AdditionalData).CustomData);
}
```