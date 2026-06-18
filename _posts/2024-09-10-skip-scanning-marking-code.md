---
title: Ability to Skip Mark Verification
layout: default
tags: v9preview3 v9
---

Starting from V9Preview3, it is now possible to skip mark verification for dishes that have the "Can skip mark scanning" checkbox checked in the TN VED EAEU code.
To do this, you need to call the method
[`SkipScanningOrderItemMarkingCode`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_SkipScanningOrderItemMarkingCode.htm),
and the presence of a mark for the marked dish will not be checked.
To resume mark verification for the dish, you need to call the method
[`ChangeOrderItemMarkingCode`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_Editors_IEditSession_ChangeOrderItemMarkingCode.htm).