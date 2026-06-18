---
title: Editing Mark Codes in Order Items
layout: default
tags: v9preview6 v9
---
The ability to edit mark codes in order items and modifiers has been added, as well as to manage the results of mark code verification via the API.

In [`IEditSession`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IEditSession.htm), the following methods have been added:

- [`AddIdentifierCodesToOrderItemUnit`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_AddIdentifierCodesToOrderItemUnit.htm) — adds identification codes for a single item unit in an order item
- [`AddIdentifierCodesToModifierItemUnit`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_AddIdentifierCodesToModifierItemUnit.htm) — adds identification codes for a single item unit in a modifier
- [`DeleteOrderItemIdentifierCodes`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_DeleteOrderItemIdentifierCodes.htm) — removes several identification codes from an order item by their unique identifiers
- [`DeleteModifierItemIdentifierCodes`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_DeleteModifierItemIdentifierCodes.htm) — removes several identification codes from a modifier by their unique identifiers
- [`ChangeOrderItemVerificationResult`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_ChangeOrderItemVerificationResult.htm) — sets the verification result for an identification code in an order item
- [`ChangeModifierItemVerificationResult`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IEditSession_ChangeModifierItemVerificationResult.htm) — sets the verification result for an identification code in a modifier

Support for storing multiple verification results for each mark code (for example, via KKT and through a plugin) has also been implemented. The `VerificationResult` property has been replaced with a dictionary [`VerificationResults`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_OrderItemIdentifierCode_VerificationResults.htm), where the key is the source of verification.

Updated classes: [`OrderItemIdentifierCode`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_OrderItemIdentifierCode.htm) and [`CodeVerificationResult`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_CodeVerificationResult.htm).

