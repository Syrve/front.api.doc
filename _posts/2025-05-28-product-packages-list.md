---
title: Product Packaging List
layout: default
tags: v9preview6 v9
---
The ability to retrieve a list of product packaging through the Front API has been added.

In the product properties ([`IProduct`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm)), a list of packaging specified in the product settings is now available. This is implemented based on [`BarcodeContainers`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_BarcodeContainers.htm).

This allows plugins to obtain information about available product packaging (e.g., bottle 0.5L, 1L, 2L) and use this information for working with barcodes and inventory management.

