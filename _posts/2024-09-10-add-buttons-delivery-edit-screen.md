---
title: Adding Buttons to the Delivery Order Edit Screen
layout: default
tags: v9preview4 v9
---
The ability to add custom buttons to the delivery order edit screen has been added.

Before sending to the plugin, the delivery order and delivery are saved in the database. The plugin can make changes through standard methods [`IEditSession`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Editors_IEditSession.htm) (for example, [`AddOrderProductItem`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_AddOrderProductItem.htm)) and save them through [`SubmitChanges`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_SubmitChanges.htm). When control is returned, the changes will be displayed on the screen.