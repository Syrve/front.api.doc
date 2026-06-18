---
title: Added ability to find the editing terminal of an order
layout: default
---
Starting from V6/V6Preview5, the method [`IOperationService.GetLastChangedOrderTerminal(IOrder order)`](http://syrve.github.io/front.api.sdk/v6/html/M_Resto_Front_Api_IOperationService_GetLastChangedOrderTerminal.htm) has been added, which returns [`IHostTerminal`](http://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Data_Organization_IHostTerminal.htm).

This method can be useful if you want to keep a log of actions related to the order in connection with the current terminal.
You can determine whether the save was made on the current terminal as follows:
```
PluginContext.Operations.GetHostTerminal().Equals(PluginContext.Operations.GetLastChangedOrderTerminal(order))
```