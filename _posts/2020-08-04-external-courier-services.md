---
title: Added methods for working with external courier services
layout: default
---

Starting from V7, the delivery [`IDeliveryOrder`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm) introduces a new field [`IDeliveryOrder.ExternalCourierServiceData`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_ExternalCourierServiceData.htm), as well as methods for assigning an external courier service [`PluginContext.Operations.ChangeDeliveryExternalCourierService`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryExternalCourierService.htm) and an external courier [`PluginContext.Operations.ChangeDeliveryExternalCourier`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryExternalCourier.htm).

### Example usage

```cs
private void EcsExample()
{
    var delivery = ...;
    var credentials = PluginContext.Operations.AuthenticateByPin(pin);

    // Identifier obtained from the external system
    Guid ecsId = ...;
    // Name of the system
    string ecsName = "Service Name";

    PluginContext.Operations.ChangeDeliveryExternalCourierService(ecsId, ecsName, delivery, credentials);
    delivery = PluginContext.Operations.GetDeliveryOrderById(delivery.Id);

    string courierName = "John Doe";
    string courierPhone = "+999 555 123 4567"; // courier's phone, in international format
    string courierComment = "Cash payment";

    PluginContext.Operations.ChangeDeliveryExternalCourier(courierName, courierPhone, courierComment, delivery, credentials)
}
```