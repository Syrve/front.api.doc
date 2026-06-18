---
title: Access to ExternalData in the KitchenOrderChanged Event
layout: default
tags: v9preview7 v9
---
The ability to access [`ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrder_ExternalData.htm) in the [`KitchenOrderChanged`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_KitchenOrderChanged.htm) notification has been added.

Previously, when the `KitchenOrderChanged` event occurred, the `IKitchenOrder` object did not contain external data. Now, external data is correctly loaded and available immediately upon receiving the notification.