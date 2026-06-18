---
title: Getting Connection Status to the Main Terminal
layout: default
tags: v8
---

In Api V8, the method [`IsConnectedToMainTerminal`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_IsConnectedToMainTerminal.htm) has been added to obtain the connection status to the Main Terminal.

This method serves as an alternative to the notification [`ConnectionToMainTerminalChanged`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_INotificationService_ConnectionToMainTerminalChanged.htm). It is designed for cases when plugins do not manage to start up by the time the notification about the terminal's connection to the Main Terminal is received, allowing them to independently monitor the connection status.