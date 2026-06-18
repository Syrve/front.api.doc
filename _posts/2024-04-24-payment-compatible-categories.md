---
title: Compatible Dish Categories for Payment Types
layout: default
tags: v9
---

The API has added the property [`PaymentType.CompatibleCategories`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Payments_IPaymentType_CompatibleCategories.htm) to retrieve dish categories compatible with the payment type.

This allows for custom checks of compatibility between payment types and dish categories (for example, bonuses can only be used to pay for certain categories).

### Example Usage

```csharp
var paymentType = PluginContext.Operations
    .GetPaymentTypes()
    .First(pt => pt.Name == "Bonuses");

var compatibleCategories = paymentType.CompatibleCategories;

// Check if the item can be paid for with this payment type
foreach (var item in order.Items.OfType<IOrderProductItem>())
{
    if (!compatibleCategories.Contains(item.Product.Category))
    {
        // This payment type cannot be used for this category
    }
}
```

### See also

* [`IPaymentType`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Payments_IPaymentType.htm)
* [`IProductCategory`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProductCategory.htm)
* Order validations before payment
* Preliminary checks in plugin UI

### See also

* [`IPaymentType`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Payments_IPaymentType.htm)
* [`IProductCategory`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProductCategory.htm)
* [Payment Types](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetPaymentTypes.htm)