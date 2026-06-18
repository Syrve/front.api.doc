---
title: Reason Property in ConstraintViolationException
layout: default
tags: v9preview5 v9
---

The exception [`ConstraintViolationException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_ConstraintViolationException.htm) has been enhanced with the [`Reason`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Exceptions_ConstraintViolationException_Reason.htm) property to provide details on the reason for the constraint violation.

### Reasons for Violations

* **ProductExcludedFromMenu** - product is excluded from the menu
* **ModifierUsing** - incorrect use of modifiers
* **PaymentTypeUsing** - issues with payment type
* **CommodityMarkUsing** - incorrect quantity of marking
* **SettingsIssue** - issues in settings

### Example Usage

```csharp
try
{
    // Order operation
}
catch (ConstraintViolationException ex)
{
    switch (ex.Reason)
    {
        case ConstraintViolationReason.ProductExcludedFromMenu:
            // Handling excluded product from menu
            break;
        case ConstraintViolationReason.ModifierUsing:
            // Handling errors with modifiers
            break;
    }
}
```

### See also

* [`ConstraintViolationException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_ConstraintViolationException.htm)
* [`ConstraintViolationReason`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_ConstraintViolationReason.htm)

* [`ConstraintViolationException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_ConstraintViolationException.htm)
* [Exception Handling](https://syrve.github.io/front.api.sdk/v9/html/N_Resto_Front_Api_Exceptions.htm)