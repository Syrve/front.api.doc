---
title: Setting Price Category via API
layout: default
tags: v9preview6 v9
---
Now you can set the price category for an order via the API even if the "Can be assigned manually in SyrveFront" checkbox is not checked in the price category settings.

The check for the AssignableManually setting has been removed when calling [`ChangePriceCategory`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_ChangePriceCategory.htm). This simplifies integration with external systems that programmatically assign the price category.