---
title: Ability to Create a Delivery Without a Client
layout: default
---
Starting from V7, the ability to create a delivery without a client has been added.

In versions up to and including V7Preview1, the [`CreateDeliveryOrder`](http://syrve.github.io/front.api.sdk/v6/html/Overload_Resto_Front_Api_Editors_IEditSession_CreateDeliveryOrder.htm) method and the [`DeliveryOrder`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm) entity required a [`Client`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Brd_IClient.htm).
Starting from V7, the client in the [`DeliveryOrder`](http://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm) has become an optional field, and in the [`CreateDeliveryOrder`](http://syrve.github.io/front.api.sdk/v7/html/Overload_Resto_Front_Api_Editors_IEditSession_CreateDeliveryOrder.htm) method, it is now possible not to specify a client when creating a delivery.
The phone number of the anonymous client corresponds to the phone from the delivery [`Phone`](http://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_Phone.htm).
A new property [`ClientName`](http://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_ClientName.htm) has been added to the [`DeliveryOrder`](http://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_IDeliveryOrder.htm) - the client's name.
This field is optional and is used only if no client is specified.
To change the [`ClientName`](http://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_ClientName.htm), a new method [`ChangeDeliveryClientName`](http://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_ChangeDeliveryClientName.htm) has been added.