---
title: Full-text Search for Street Directory
layout: default
---
A [function](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_SearchStreets.htm) for searching [streets](https://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Brd_IStreet.htm) by name or external key ([ExternalId](https://syrve.github.io/front.api.sdk/v6/html/P_Resto_Front_Api_Data_Brd_IStreet_ExternalId.htm)) has been added, with the ability to limit the search area to a specific city or a list of cities.

The methods for retrieving all streets ([GetAllStreets](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_GetAllStreets.htm)/[GetActiveStreets](https://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_GetActiveStreets.htm) ) are deprecated and should not be used for filtering or searching on the plugin side, as this may negatively impact performance with a large street directory.

By the way, a similar [function](https://syrve.github.io/front.api.sdk/v5/html/M_Resto_Front_Api_V5_IOperationService_SearchClients.htm) for full-text search starting from V5 is also available for the [clients](https://syrve.github.io/front.api.sdk/v5/html/T_Resto_Front_Api_V5_Data_Brd_IClient.htm) directory.