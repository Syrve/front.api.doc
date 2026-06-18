---
title: Update on Methods for Retrieving Lists of Orders, Deliveries, Reserves, and Banquets
layout: default
---

In API version V7, we made changes to the methods for retrieving lists of orders, deliveries, reserves, and banquets. This includes changes to the methods for retrieving entity data by known revision.


Retrieving the complete list of all entities:

- The method for retrieving the list of reserves / banquets has not changed —
[`GetReserves`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetReserves.htm),
which returns them in any
[status](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Brd_ReserveStatus.htm);
- The method for retrieving the general list of orders (regular and delivery) has changed —
[`GetOrders`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetOrders.htm),
which now has optional parameters:
	- `includeDeleted` — include in the result orders in
[status](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_OrderStatus.htm)
`Deleted`, which were previously not included;
	- `excludeDeliveryOrders` — exclude delivery orders from the result.
- The method for retrieving the list of delivery orders (separately from regular ones) has changed —
[`GetDeliveryOrders`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetDeliveryOrders.htm),
which now has an optional parameter:
	- `includeDeleted` — include in the result non-cancelled deliveries
([delivery status](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_DeliveryStatus.htm) != `Cancelled`) and their orders in
[status](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Orders_OrderStatus.htm)
`Deleted`, which were previously included by default.

The principle of retrieving entities by revision has changed.
Previously, it was only possible to retrieve delivery orders and only a list of objects.
The thing is, besides deleted orders in the `Deleted` status, there are also irreversibly deleted orders, of which only the `id` remains and only on the Main terminal.
Such irreversibly deleted orders occur when splitting an order into 2FR.
Now, when retrieving entities by known revision, an object
[`ChangedEntities<T>`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Common_ChangedEntities_1.htm)
is returned, which contains a [list of changed entities](https://syrve.github.io/front.api.sdk/v7/html/F_Resto_Front_Api_Data_Common_ChangedEntities_1_Entities.htm)
and the [maximum revision](https://syrve.github.io/front.api.sdk/v7/html/F_Resto_Front_Api_Data_Common_ChangedEntities_1_RevisionTo.htm) of the entities in the list.
The changed entity itself
[`ChangedEntity<T>`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Common_ChangedEntity_1.htm)
is the `id` and the object, if this object has not been irreversibly deleted.

Retrieving changed entities by known revision:

- [`GetChangedOrders`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetChangedOrders.htm)
— retrieving changed orders;
- [`GetChangedDeliveryOrders`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetChangedDeliveryOrders.htm)
— retrieving changed deliveries;
- [`GetChangedReserves`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetChangedReserves.htm)
— retrieving changed reserves / banquets.