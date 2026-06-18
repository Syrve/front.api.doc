---
title: Automatic Closure of Delivery Order upon Trip Completion
layout: default
tags: v8

---

Starting from API V8Preview3, upon trip completion (calling the method [`ChangeRideStatus`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_ChangeRideStatus.htm) with the status [`DeliveredFinish`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Brd_RideStatus.htm)), the delivery associated with this trip is also closed.

The behavior of the method [`SetDeliveryDelivered`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_SetDeliveryDelivered.htm) has also been changed. Now, when this method is called, the current time is recorded in the actual delivery time [`ActualDeliverTime`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_ActualDeliverTime.htm).

To change the [`ActualDeliverTime`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_Data_Orders_IDeliveryOrder_ActualDeliverTime.htm) after calling [`SetDeliveryDelivered`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_SetDeliveryDelivered.htm), you need to call the method [`ChangeDeliveryActualDeliverTime`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_Editors_IEditSession_ChangeDeliveryActualDeliverTime.htm) specifying the required delivery completion time.

