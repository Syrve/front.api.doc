---
title: Improvements for the KitchenOrderChanged Event
layout: default
tags: v9preview7 v9
---

Plugin developers now have the ability to directly access [`ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_ExternalData.htm) in the [`IKitchenOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrder.htm) object when the KitchenOrderChanged event is triggered, which has now been renamed to [`GetKitchenOrderChanged`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_INotificationService_GetKitchenOrderChanged.htm).

If the previous notification behavior is required, it is sufficient to pass an optional flag `false` in the `includeExternalData` argument of the method.

Now developers can obtain data from [`IKitchenOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrder.htm).[`ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_ExternalData.htm) immediately, without additional API calls. This improves performance by reducing the number of calls and simplifies working with [`ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_ExternalData.htm).