---
title: The ITable interface has been updated with a link to the restaurant section it belongs to
layout: default
---

The [`ITable`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_Sections_ITable.htm) interface has been updated with the [`RestaurantSection`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_ITable_RestaurantSection.htm) property, which returns a link to the restaurant section.

Previously, to find the restaurant section to which a table belongs, it was necessary to request all sections through the [`GetTerminalsGroupRestaurantSections`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetTerminalsGroupRestaurantSections.htm) method and, by iterating through the tables in each section, find the desired one.