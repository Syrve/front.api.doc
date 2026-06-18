---
title: Full Name for IUser
layout: default
tags: v8
---

In Api V8, the ability to retrieve the user's full name specified in Syrve Office has been added.

For this, a structure [`UserFullName`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Users_UserFullName.htm) has been added to the Api, which contains 3 fields:

- string [`FirstName`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Users_UserFullName_FirstName.htm) - Employee's first name;
- string [`MiddleName`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Users_UserFullName_MiddleName.htm) - Employee's middle name;
- string [`LastName`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Users_UserFullName_LastName.htm) - Employee's last name.

A new method [`GetUserFullName`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetUserFullName.htm) has also been added to the Api - to retrieve the full name using it, you need to pass the user object [`IUser`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Security_IUser.htm).