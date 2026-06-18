---
title: Barcodes
layout: default
---

The API V7 has introduced mechanisms for working with product barcodes.
You can now find a product by its barcode using the method [`IOperationService.GetProductByBarcode`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetProductByBarcode.htm).
You can also retrieve a list of all barcodes used by a product.
For this, the interface [`IProduct`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Assortment_IProduct.htm) has been enhanced with a list of packaging types [`IProduct.BarcodeContainers`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Assortment_IProduct_BarcodeContainers.htm), from which you can find the barcodes using the property [`IBarcodeContainer.Barcode`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Assortment_IBarcodeContainer_Barcode.htm).