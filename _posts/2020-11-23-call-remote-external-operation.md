---
title: Added the ability for plugins to interact over the network
layout: default
---

Starting from V7Preview5, using the method [`CallExternalOperation`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_CallExternalOperation__2.htm), a plugin can invoke an operation implemented by another plugin on a different terminal.

Previously, interaction between plugins was only available within a single terminal ([details]({{ site.baseurl }}{% post_url 2018-08-03-external operations%})).
Now, the `CallExternalOperation` method has an optional `terminal` argument that allows specifying which terminal the operation should be executed on.
If this argument is left `null`, the operation will be executed on the local terminal.
In any case, the terminal where the operation is expected to be executed must have a plugin that registered this external operation using [`RegisterExternalOperation`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_RegisterExternalOperation__2.htm).

The ability to remotely execute external operations will simplify the development of plugins that require data exchange between centroids installed on different terminals.
Previously, such plugins had to find each other on the network, execute and process network requests, and accordingly, permissions for opening/listening to ports had to be configured during installation, etc.
Additionally, auxiliary plugins that provide other plugins access to data from external systems now only need to be installed once on the main terminal.

To allow specifying the terminal on which the operation should be executed, a reference to [terminals](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_ITerminal.htm) has been added to the API.
Accompanying changes:

* Added the method [`GetTerminals`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetTerminals.htm), which returns a list of terminals for the current restaurant.
* [`GetHostTerminal`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetHostTerminal.htm) returns the local terminal ([`ITerminal`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_ITerminal.htm)).
* [`GetHostTerminalSettings`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetHostTerminalSettings.htm) returns the settings of the local terminal ([`IHostTerminalSettings`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_IHostTerminalSettings.htm)).
* The separate method `GetHostTerminalCultureInfo` has been removed; culture information can now be obtained as part of the local terminal settings.