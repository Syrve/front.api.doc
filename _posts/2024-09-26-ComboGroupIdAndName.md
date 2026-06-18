---
title: Combo Groups When Creating from API
layout: default
tags: v9preview3 v9
---

In V9Preview3, the API method [AddOrderCombo](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_AddOrderCombo.htm) has been modified: the argument `IReadOnlyDictionary<Guid, IOrderCookingItemStub> comboItems` has been replaced with `IReadOnlyDictionary<ComboGroupIdAndName, IOrderCookingItemStub> comboItems`. Additionally, a new class [ComboGroupIdAndName](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_ComboGroupIdAndName.htm) has been introduced for this change.

This modification allows the desired name of the [dish group](https://en.syrve.help/articles/card/topic-18/a/h2_829400620) of the combo to be passed to SyrveFront. This is applicable when generating reports using the [OLAP sales report](https://en.syrve.help/articles/office-8-9/olap-sales) in cases where multiple combo groups contain the same dishes (see the `Combo Name` field).

A similar change has been made to the API method [UpdateOrderComboItems](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_UpdateOrderComboItems.htm).

**IMPORTANT**

Due to these modifications, when transitioning to API versions V9Preview3 and above, it is necessary to correct the usage of the aforementioned methods in the plugins being used. It should be noted that in [ComboGroupIdAndName](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_ComboGroupIdAndName.htm) the [GroupName](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_ComboGroupIdAndName_GroupName.htm) cannot have a value of `null`. If the group name is not significant for you, simply pass an empty string.