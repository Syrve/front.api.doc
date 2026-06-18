---
title: Extended Data on Measurement Units in Product and ChequeSale
layout: default
tags: v9preview2 v9

---

In the API V9Preview2, in the interface [`IProduct`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm),
the property `MeasuringUnitName` has been replaced with [`MeasuringUnit`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_MeasuringUnit.htm)
of type [`IMeasuringUnit`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IMeasuringUnit.htm),
which stores more information.

In the class [`ChequeSale`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Tasks_ChequeSale.htm),
a property [`MeasuringUnit`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_Tasks_ChequeSale_MeasuringUnit.htm)
of type [`MeasuringUnitInfo`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_Tasks_MeasuringUnitInfo.htm) has been added.
This property can be modified by plugins and therefore does not have an `Id` field to avoid confusion and not to link it with the actual `MeasureUnit`.