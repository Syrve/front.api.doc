---
title: Links to OrderItemId in ChequeSale
layout: default
tags: v9preview5 v9
---
The property [`OrderItemIds`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Cheques_ChequeSale_OrderItemIds.htm) has been added to the class [`ChequeSale`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Cheques_ChequeSale.htm).

The property contains a list of order item identifiers associated with the cheque line. It can contain multiple elements if several lines in the order are combined into one line in the cheque. It remains empty for cheques not linked to orders, as well as for advance cheques.

```csharp
public class ChequeSale
{
    /// <summary>
    /// List of order item identifiers.
    /// Can contain multiple elements if several lines in the order are combined into one line in the cheque.
    /// Remains empty for cheques not linked to orders, as well as for advance cheques.
    /// </summary>
    List<Guid> OrderItemIds { get; }
}
```