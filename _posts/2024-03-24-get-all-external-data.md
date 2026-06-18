---
title: Getting Full ExternalData of a Regular/Kitchen Order
layout: default
tags: v8
---

In Api V8, two new operations have been added: [`GetOrderAllExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetOrderAllExternalData.htm) and [`GetKitchenOrderAllExternalData`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetKitchenOrderAllExternalData.htm). These operations allow you to retrieve all ExternalData for regular and kitchen orders, respectively.

The parameter in the operations `isPublicOnly` determines which list we want to obtain: `false` - the full list of ExternalData, `true` - the list of public ExternalData (`isPublic = true`).