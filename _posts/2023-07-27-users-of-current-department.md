---
title: Indicator of belonging to the current department for IUser
layout: default
tags: v8preview7 v8
---

Starting from API V8PreviewV7:
1. The method for retrieving all users [`IOperationService.GetUsers`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetUsers.htm) by default returns only employees of the current enterprise. To retrieve all SyrveChain users, the parameter `fromAllDepartments = true` must be passed.
1. The property [`IUser.AssignedToCurrentDepartment`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Security_IUser_AssignedToCurrentDepartment.htm) has been added — the property "indicates whether the user belongs to the current enterprise".