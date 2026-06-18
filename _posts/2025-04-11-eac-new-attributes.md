---
title: Customs Code Reference — New Features
layout: default
tags: v9preview7 v9
---
New features have been added to the Customs Code Reference (Commodity Nomenclature for Foreign Economic Activity) in Front API.

Different rules apply to marked goods for various product categories. New settings have been added to [`IOuterEconomicActivityNomenclatureCode`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Device_IOuterEconomicActivityNomenclatureCode.htm):

- [`PermissiveMode`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_IOuterEconomicActivityNomenclatureCode_PermissiveMode.htm) (Permissive Mode) — a feature that allows configuring behavior when working with labeling
- [`ByInstanceAccounting`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Device_IOuterEconomicActivityNomenclatureCode_ByInstanceAccounting.htm) (Instance Accounting) — a feature for accounting goods by instances

These settings are intended for use in the `AlcoholMarkingPlugin` and `OnlineVerificationMarkingPlugin` for configuring the desired behavior of the nomenclature.