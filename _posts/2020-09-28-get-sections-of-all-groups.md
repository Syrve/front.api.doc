---
title: Added the ability to get a list of existing groups and a list of sections for each group.
layout: default
---

Based on the request [`#143`](https://github.com/syrve/front.api.sdk/issues/143). In V7Preview4, it became possible to get a list of all groups, as well as a list of sections for any group, not just the current one.

New methods added:
- [`GetTerminalsGroups()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetTerminalsGroups.htm) - returns all existing groups
- [`GetRestaurantSectionsByTerminalsGroup(ITerminalsGroup terminalsGroup)`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetRestaurantSectionsByTerminalsGroup.htm) - returns sections of the specified group in the arguments

In addition, the section now has a link to the parent group:
[`IRestaurantSection.TerminalsGroup`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_IRestaurantSection_TerminalsGroup.htm)

The method for getting sections of the current group `GetRestaurantSections` will not be available in V7Preview4. Instead, you can use
```cs
// Get all sections of the current group
var currentGroupSections = PluginContext.Operations.GetRestaurantSectionsByTerminalsGroup(PluginContext.Operations.GetHostTerminalsGroup());
```