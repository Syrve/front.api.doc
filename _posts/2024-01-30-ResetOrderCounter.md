---
title: Resetting Order Numbering
layout: default
tags: v9preview1 v9
---

In Api V9Preview1, the ability to reset order numbering within a group via the Api has been added.

To do this, a new method [`ResetOrderCounter`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_ResetOrderCounter.htm) has been introduced in the Api. To use it, all cash shifts on the terminals in the group must be closed. As a result of the method's execution, the numbering of new orders starts again from 1.

This method is analogous to the setting __Start order numbering at 1 for each cash shift__ in Syrve Office in the __[`Additional`](https://en.syrve.help/articles/office-8-7/topic-252/a/h2_1804485782)__ section, but it allows for resetting order numbering only in necessary situations, without the need to change settings in Syrve Office.