---
title: Deleted Items in PastOrder
layout: default
tags: v9preview5 v9
---
Now in the API methods that use [`IPastOrder`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IPastOrder.htm), deleted order items are available.

This is necessary for the correct printing of item receipts, as all items, including deleted ones, must be displayed.