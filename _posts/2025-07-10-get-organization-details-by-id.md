---
title: Retrieving Organization Data by Identifier.
layout: default
tags: v9preview6 v9
---
In the API V9Preview6, the ability to retrieve organization data by Id has been added for the UK.

- In [`IOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IOrder.htm), a new property [`EInvoiceOrganizationId`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrder_EInvoiceOrganizationId.htm) has been added - the Id of the organization for which the invoice will be created.
- A new method [`GetOrganizationDetailsById`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetOrganizationDetailsById.htm) has been added, which takes the organization Id and returns the organization data [`OrganizationDetailsInfo`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Payments_OrganizationDetailsInfo.htm).