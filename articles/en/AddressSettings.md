---
title: Getting Delivery Address Settings
layout: default
tags: v8
permalink: /v8/en/AddressSettings.html
---
The V8 API has introduced the ability to retrieve address settings for the correct operation of delivery creation.

To do this, a property [AddressShowTypeSettings](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Organization_IRestaurant_AddressShowTypeSettings.htm) was added to the restaurant settings [IRestaurant](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Organization_IRestaurant.htm).

How to get the new delivery address settings:

```cs
IRestaurant restaurant = PluginContext.Operations.GetHostRestaurant();
AddressShowTypeSettings addressShowTypeSettings = restaurant.AddressShowTypeSettings;
```

The ``addressShowTypeSettings`` will have the following fields:

- [``UseNewFormat``](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Settings_AddressShowTypeSettings_UseNewFormat.htm) - whether to use the delivery address format with fields Line1 and Line2.

- [``UseLiveSearch``](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Settings_AddressShowTypeSettings_UseLiveSearch.htm) - whether to use live search (DaData) for adding delivery addresses on SyrveFront.

- [``AddressShowType``](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Settings_AddressShowTypeSettings_AddressShowType.htm) - what type of delivery address display is used in SyrveFront and Syrve Office.

Address display types:

LEGACY - Address format with fields "City", "Street", "House", "Building"

CITY - Address format with fields "Where to deliver" (Line1), "Entrance", "Floor", etc.

INTERNATIONAL - Address style in the United Kingdom with Line1 and Line2

NOPOSTCODE - Address style of the UAE.



This functionality may be useful for the plugin to understand whether it can use the fields Line1 and Line2 for creating the delivery address when creating a delivery on SyrveFront.