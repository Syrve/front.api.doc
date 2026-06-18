---
title: When creating a reservation, it became possible to specify an identifier for it
layout: default
---

Starting from V7, the methods [`CreateReserve`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_CreateReserve.htm), [`CreateBanquet`](https://syrve.github.io/front.api.sdk/v7/html/Overload_Resto_Front_Api_Editors_IEditSession_CreateBanquet.htm), and their overloads allow you to specify an external identifier ([`ExternalId`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Brd_IReserve_ExternalId.htm)) for the created object ([`IReserve`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Brd_IReserve.htm)). This identifier is convenient for synchronization with an external system. You can retrieve a reservation by its external identifier using the method [`TryGetReserveByExternalId`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_TryGetReserveByExternalId.htm).