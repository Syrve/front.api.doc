---
title: New Delivery Statuses in the API
layout: default
tags: v9
---

New statuses have been added to [`DeliveryStatus`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_DeliveryStatus.htm):

* **CookingStarted** - cooking started
* **CookingCompleted** - cooked
* **Packed** - packed

A property [`PackedStatusOnCookingEnabled`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Organization_IRestaurant_PackedStatusOnCookingEnabled.htm) has been added to [`IRestaurant`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_IRestaurant.htm) to check if the packing process is enabled.

```csharp
var delivery = order as IDeliveryOrder;
if (delivery != null)
{
    switch (delivery.DeliveryStatus)
    {
        case DeliveryStatus.CookingStarted:
            // Handle cooking start
            break;
        case DeliveryStatus.Packed:
            // Handle packed status
            break;
    }
}
```

### See also

* [`IDeliveryOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm)
        case DeliveryStatus.Packed:
            // Handle order packing
            break;
    }
}
```

### See also

* [`DeliveryStatus`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_DeliveryStatus.htm)
* [`IDeliveryOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm)
* [`IRestaurant`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_IRestaurant.htm)