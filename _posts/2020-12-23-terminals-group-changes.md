---
title: Main Terminal Setting Changed in Group
layout: default
---

In SyrveRms 7.5 [the method](https://en.syrve.help/articles/releasenotes/version-7-5/a/h3__457162169) for configuring the main terminal in a group has changed, so in the API starting from V7Preview5, the main terminal can be obtained directly from the group, rather than being calculated through points of sale as before.

Previously, to determine if the local terminal was the main one in the group, it was necessary to check for the presence of the main point of sale among local points of sale ([`GetHostTerminalPointsOfSale`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetHostTerminalPointsOfSale.htm)) (`IPointOfSale.IsMain`). Starting from SyrveRms 7.5, points of sale no longer have the "Main Cash Register" checkbox, and the main terminal is set directly for the group. Accordingly, starting from V7Preview5, instead of `IPointOfSale.IsMain`, the property [`ITerminalsGroup.MainTerminal`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_ITerminalsGroup_MainTerminal.htm) has been added.

In previously released versions of the API, the old configuration scheme will be emulated where possible — the point of sale of the main terminal will be considered the main one. If the main terminal has multiple points of sale, the default point of sale will be considered the main one, and if none of the points of sale is marked as "Default," the first one will be considered the main one (they are sorted in lexicographical order). If the main terminal has no points of sale, plugins of older versions will not be able to determine that this terminal is the main one.

Additionally, starting from V7Preview5, the following changes have occurred:

* [`TerminalsGroupChanged`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_TerminalsGroupChanged.htm) — notification of group change
* [`GetTerminalsGroupTerminals`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetTerminalsGroupTerminals.htm) — method to get terminals of the specified group
* [`GetTerminalsGroupRestaurantSections`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetTerminalsGroupRestaurantSections.htm) — list of sections of the specified group (this method was previously called `GetRestaurantSectionsByTerminalsGroup`)
* [`GetHostAgentId`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetHostAgentId.htm) — identifier of the local agent associated with the local terminal (this method was previously called `GetAgentId`)
* [`IHostTerminalSettings.IsMainTerminal`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_IHostTerminalSettings_IsMainTerminal.htm) — whether the terminal is the main one (this property was previously called `IHostTerminalSettings.SingleInstancePluginsCompatible`)

Other changes related to group and terminal settings can be found in the note about [network interaction between plugins](https://syrve.github.io/front.api.doc/2020/11/23/call-remote-external-operation.html).