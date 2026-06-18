---
title: Information about Default Modifiers
layout: default
tags: v8preview6 v8
---

In the kitchen order of API version V8Preview6, it became possible to learn details about modifiers that should be hidden and about removed modifiers that would have been hidden if they were part of the dish.

- The kitchen modifier [`IKitchenOrderModifierItem`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Kitchen_IKitchenOrderModifierItem.htm)
has been added with the property [`IsHidden`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrderModifierItem_IsHidden.htm),
which indicates that the modifier should not be displayed either in the service check or on the kitchen display screen (KDS).
Such a modifier has the "Hide if default amount" checkbox checked, the "Default amount" is greater than zero, and the modifier has been added to the dish with exactly the default amount.

- A list of modifiers that were added to the dish with a non-zero default amount and then removed from the dish (`x0` modifiers) has been added to a regular dish, a composite dish, and a component of a composite dish:
	- [`IKitchenOrderProductItem.ZeroAmountModifiersData`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrderProductItem_ZeroAmountModifiersData.htm)
	- [`IKitchenOrderCompoundItem.ZeroAmountCommonModifiersData`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrderCompoundItem_ZeroAmountCommonModifiersData.htm)
	- [`IKitchenOrderCompoundItemComponent.ZeroAmountModifiersData`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Kitchen_IKitchenOrderCompoundItemComponent_ZeroAmountModifiersData.htm)