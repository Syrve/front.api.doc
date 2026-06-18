---
title: Address of the Neighboring Terminal
layout: default
tags: v8preview2 v8
---

In the V8Preview2 API, it became possible to find out the address of the neighboring terminal.

A method [`TryGetTerminalAddress`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetTerminalAddress.htm) has been added, which returns the address of the specified terminal. The returned value can be an IPv4/IPv6 address, a domain name, or a NetBIOS name.