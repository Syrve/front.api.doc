---
title: Moving an Order to Another Table
layout: default
---
Starting from V6, it will be possible to move an order to another table.

The method [`ChangeOrderTables`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderTables.htm) is used to move an order to another table or tables.
If the order is a reservation, the reservation tables should also be changed by calling the method [`ChangeReserveTables`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_Editors_IEditSession_ChangeReserveTables.htm) within the same editing session.