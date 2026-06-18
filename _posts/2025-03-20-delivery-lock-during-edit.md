---
title: Delivery Lock During Editing from Plugin
layout: default
tags: v9
---

The ability to lock delivery during editing from the plugin has been added to prevent conflicts when editing simultaneously through Front and the web Call Center.

### Features

* Locking via [`TryStartDeliveryEdititng`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryStartDeliveryEdititng.htm)
* The lock applies to all terminals in the group
* Indication in the Front UI about the lock by the plugin
* Automatic release when exiting [`ExecuteContinuousOperation`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ExecuteContinuousOperation.htm)

### Usage

The `TryStartDeliveryEdititng` method can only be used within `ExecuteContinuousOperation`. The lock is automatically released upon exiting `ExecuteContinuousOperation`.

```csharp
PluginContext.Operations.ExecuteContinuousOperation(os =>
{
    var delivery = os.GetDeliveryOrders().Last();
    if (os.TryStartDeliveryEdititng(delivery.Id))
    {
        // Delivery is locked, editing can proceed
        var editSession = os.CreateEditSession();
        // Make changes
        os.SubmitChanges(editSession);
    }
    else
    {
        // Handle the situation when the delivery is already locked
    }
});
```

### See also

* [`IOperationService.TryStartDeliveryEdititng`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_TryStartDeliveryEdititng.htm)
* [`IOperationService.ExecuteContinuousOperation`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ExecuteContinuousOperation.htm)
* [`IDeliveryOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm)