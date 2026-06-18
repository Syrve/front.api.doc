---
title: Creating a Delivery with Address Fields Line1 and Line2
layout: default
tags: v8
---
In the API V8, it became possible to create deliveries where the address, instead of the fields for city, street, house, and building, is formed using the [`Line1`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Brd_IAddress_Line1.htm) field.

``Line1`` is the part of the address that indicates how to find the object on the map during geocoding.

Example: ``London, Warsaw Highway, bld.86, corp.2``

Along with the ``Line1`` field, a new field [`Line2`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Brd_IAddress_Line2.htm) can be used - a part of the address that allows you to accurately locate the client at the found object (entrance, floor, apartment, etc.).

Example: ``entr. 3, fl. 4, apt. 55``