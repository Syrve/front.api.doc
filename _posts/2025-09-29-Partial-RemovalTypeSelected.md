---
title: Method of Write-off for Full, Partial Return, or Deletion of an Order
layout: default
tags: v9preview7 v9
---
In the API V9Preview7, it became possible to obtain the method of write-off for full, partial return, or deletion of an order.

Two new notifications were added:
- [`RemovalTypeSelected`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_RemovalTypeSelected.htm) is used to notify the plugin about the reason for the write-off of an order that is being fully returned or a canceled order is being deleted. If one of the subscribed plugins throws an `OperationCanceledException`, the further operation will be canceled.
- [`PartialOrderItemsRemovalTypeSelected`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_INotificationService_PartialOrderItemsRemovalTypeSelected.htm) is used to notify the plugin about the reason for the write-off when performing a partial return of items in the order. If one of the subscribed plugins throws an `OperationCanceledException`, the further operation will be canceled.