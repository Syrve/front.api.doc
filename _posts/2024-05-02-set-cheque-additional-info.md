---
title: Method of Sending Receipt
layout: default
tags: v8
---
Starting from version V8, you can set the method of sending the order receipt - [`ChequeAdditionalInfo`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Payments_ChequeAdditionalInfo.htm), which is passed as an argument - [`SetChequeAdditionalInfo`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_SetChequeAdditionalInfo.htm).

- [`ChequeAdditionalInfo`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Payments_ChequeAdditionalInfo.htm) - information about the receipt.
- [`IOrder`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Orders_IOrder.htm) - the order for which you need to set the receipt information.
- [`ICredentials`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Security_ICredentials.htm) - authentication data.

Example:
```cs
Operations.AddButtonToPaymentScreen("Add Cheque", false, true, x =>
{
    var isChecked = !x.state.isChecked;
    var caption = isChecked ? "Added Cheque" : "Add Cheque";

    var chequeAdditionalInfo = new ChequeAdditionalInfo(false, "+999 555 123 4567", "mail@mail.com", "");

    x.os.SetChequeAdditionalInfo(chequeAdditionalInfo, x.order, x.os.GetDefaultCredentials());
    x.os.UpdatePaymentScreenButtonState(x.state.buttonId, caption, isChecked);
}, SyrveIcon);
```