---
title: List of Packaging Without Barcode Binding
layout: default
tags: v9preview7 v9
---
The `Containers` property has been added to the [`IProduct`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm) interface for working with packaging without mandatory binding to barcodes.

Previously, the API only provided [`BarcodeContainers`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_BarcodeContainers.htm), which contained only packaging linked to barcodes. Now, through the [`Containers`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Assortment_IProduct_Containers.htm) property, all product packaging is available, regardless of the presence of a barcode.

This allows for more convenient handling of packaging in cases of partial product withdrawal and correctly calculating the MRP (maximum retail price) check in labeling regulation plugins.