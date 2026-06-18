---
title: Checking Rights When Working with Delivery Clients
layout: default
---

In the API V7, the operation [`ChangeClientBlacklistInfo`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_ChangeClientBlacklistInfo.htm) has added a rights check for [`D_AHR: Add Guest to the "High Risk" List`](https://en.syrve.help/articles/office-8-7/topic-745).

Additionally, for the operations [`SearchClients`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_SearchClients.htm) and [`TryGetClientByPhone`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetClientByPhone.htm), a rights check for [`B_GUEST: Working with the Guest Directory`](https://en.syrve.help/articles/office-8-7/topic-745) has been added.