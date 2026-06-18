---
title: Delivery Status Extension DeliveryStatus
layout: default
tags: v9preview3 v9
---

Starting from V9Preview3, the delivery status table [DeliveryStatus](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Brd_DeliveryStatus.htm) has been updated.

The status `Unconfirmed` has been removed (replaced by the status `New`), and `New` has branched out into `Confirmed`, `CookingStarted`, `CookingCompleted`, and `Packed`.

**Current Delivery Status Table**

| Status | Description |
| ------ | ----------- |
| New | _New (awaiting confirmation)_ |
| Confirmed | _Confirmed (awaiting cooking to start)_ |
| CookingStarted | _Cooking_ |
| CookingCompleted | _Cooked (being packed)_ |
| Packed | _Packed (awaiting courier or pickup)_ |
| Waiting | _Courier assigned (awaiting dispatch)_ |
| OnWay | _On the way (heading to the customer)_ |
| Delivered | _Delivered (courier is returning)_ |
| Closed | _Closed_ |
| Cancelled | _Cancelled_ |

Don't forget about the [order assembly process](https://en.syrve.help/articles/front-8-9/souschef1/a/h2_204041478). When the assembly process is disabled, delivery, upon reaching the status `CookingCompleted`, will automatically proceed to the status `Packed`, thus completing the cooking stage.