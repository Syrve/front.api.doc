---
title: The section schema became part of the section
layout: default
---
Starting from V7, the graphical section schema ([`ISectionSchema`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_Sections_ISectionSchema.htm)) becomes a child object of the section ([`IRestaurantSection`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_Sections_IRestaurantSection.htm)). When the schema is changed, a general notification [`RestaurantSectionChanged`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_RestaurantSectionChanged.htm) will be generated. You can obtain the schema for the section, as before, using the method [`restaurantSection.TryGetSectionSchema()`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Data_Organization_Sections_RestaurantSectionExtensions_TryGetSectionSchema.htm). The separate methods `GetSectionSchemas`, `GetSectionSchemaById`, etc. have been removed.

Previously, up to and including V6, the section schema was an independent entity with its own identifier, and there was no ability to track schema changes.