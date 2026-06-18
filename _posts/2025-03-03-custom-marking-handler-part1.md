---
title: Registering Custom Identifier Code Handlers
layout: default
tags: v9preview6 v9
---
The ability to register custom identifier code handlers has been added through the method [`RegisterIdentifierCodeHandlers`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_RegisterIdentifierCodeHandlers.htm).

## Handler Capabilities

The handler can:
- Validate the format of the identifier code
- Perform checks and provide results

One code can be processed by multiple handlers independently. For example, one mark can be verified through a fiscal registrar and through the "Honest Sign" system.

## IIdentifierCodeHandler Interface

[`IIdentifierCodeHandler`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Orders_IIdentifierCodeHandler.htm) includes the following methods:

- [`IsIdentifierCodeSupported`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Data_Orders_IIdentifierCodeHandler_IsIdentifierCodeSupported.htm) — determines whether the handler can recognize the code (for the order item or modifier) and returns specific flags
- [`VerifyIdentifierCode`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Data_Orders_IIdentifierCodeHandler_VerifyIdentifierCode.htm) — performs verification of the identifier code added to the item or modifier

Handler properties:
- `SourceKey` — a unique key identifying the handler
- `Description` — a human-readable description of the handler