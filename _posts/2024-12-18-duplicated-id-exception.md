---
title: DuplicatedIdException Exception
layout: default
tags: v9preview5 v9
---

A [`DuplicatedIdException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_DuplicatedIdException.htm) has been added to identify duplication of entity IDs.

It allows for a clear distinction between cases of identifier duplication and other errors. It applies to orders, guests, streets, dishes, payments, combos, modifiers, and components.

### Example usage

```csharp
try
{
    var order = operations.CreateOrder(...);
}
catch (DuplicatedIdException ex)
{
    // An order with this ID already exists
    PluginContext.Log.Warn($"Duplicate order ID detected: {ex.Message}");
}
```

### See also

* [`DuplicatedIdException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_DuplicatedIdException.htm)
* [Exception Handling](https://syrve.github.io/front.api.sdk/v9/html/N_Resto_Front_Api_Exceptions.htm)