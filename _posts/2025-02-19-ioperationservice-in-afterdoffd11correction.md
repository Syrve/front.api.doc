---
title: IOperationService in AfterDoFfd11CorrectionOnPaymentOrderAction
layout: default
tags: v9preview6 v9
---
A parameter [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm) has been added to the method [`AfterDoFfd11CorrectionOnPaymentOrderAction`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Data_Cheques_IChequeTaskProcessor_AfterDoFfd11CorrectionOnPaymentOrderAction.htm) of the interface [`IChequeTaskProcessor`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Cheques_IChequeTaskProcessor.htm), similar to [`AfterDoCheckAction`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Data_Cheques_IChequeTaskProcessor_AfterDoCheckAction.htm).

This allows external plugins to work correctly with operations in the context of FFD 1.1 correction when paying for an order. Using [`PluginContext.Operations`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_PluginContext_Operations.htm) in this method could lead to an [`EntityInUseException`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Exceptions_EntityInUseException.htm) when saving data to [`ExternalData`](https://syrve.github.io/front.api.sdk/v9/html/P_Resto_Front_Api_Data_Orders_IOrder_ExternalData.htm), as the method is called in a limited context after [`PayOrder`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_PayOrder.htm) from [`ExecuteContinuousOperation`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ExecuteContinuousOperation.htm).

