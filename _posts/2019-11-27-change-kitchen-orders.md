---
title: Added the ability to switch the statuses of kitchen order dishes
layout: default
---

Starting from V7, it will be possible to switch the statuses of kitchen order dishes. This will allow for the implementation of an interactive kitchen display (KDS), or alternative control of the standard kitchen display, or to automatically switch the statuses of dishes according to some external algorithm.

The units of preparation in the kitchen are dishes ([`IKitchenOrderCookingItem`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrderCookingItem.htm)) and modifiers that are prepared separately from their dishes ([`IKitchenOrderModifierItem`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrderModifierItem.htm), [`IsSeparate`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrderModifierItem_IsSeparate.htm)).
You can set a new status for them using the method [`ChangeKitchenOrderItemsProcessingStatus`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_ChangeKitchenOrderItemsProcessingStatus.htm). For example, you can mark a dish as prepared like this:

```cs
PluginContext.Operations.ChangeKitchenOrderItemsProcessingStatus(
    kitchenOrder, // kitchen order for which we want to specify a new status for dishes or modifiers
    new[] { cookingItem }, // list of dishes for which we want to specify a new status
    Array.Empty<IKitchenOrderModifierItem>(), // list of modifiers for which we want to specify a new status
    KitchenOrderItemProcessingStatus.Processed); // new status
```

Modifiers that are prepared together with the dish do not have their own status, they cannot be managed directly, and they should not be passed to the `ChangeKitchenOrderItemsProcessingStatus` method; their status will change along with the status of the dish.