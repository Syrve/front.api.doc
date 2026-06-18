---
title: Added the ability to work with tabs
layout: default
---

Starting from version SyrveRms 7.1.3 in fast food mode, it became possible to mark an order as a tab, giving it a special memorable name. In this regard, functionality has been added to API V7 that allows working with tabs.

- [`ITerminalsGroup.IsTabMode`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_ITerminalsGroup_IsTabMode.htm) — whether tab mode is enabled for the group.
- [`IOrder.TabName`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Orders_IOrder_TabName.htm) — the name of the tab. It may return `null` when the order is not marked as a tab.
- [`IEditSession.MarkOrderAsTab`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Editors_IEditSession_MarkOrderAsTab.htm) — mark the order as a tab, giving it the corresponding name.
This action can be performed within an editing session while performing multiple actions with the order or with a single line call to [`IOperationService.MarkOrderAsTab`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_Extensions_OperationServiceExtensions_MarkOrderAsTab.htm), which will create a session, mark the order as a tab, and save the changes behind the scenes.

More about editing sessions in the [relevant section]({{ site.baseurl }}/v6/en/Data editing.html).

More about the functioning of tab mode in the [documentation](https://en.syrve.help/smart/project-front/topic-69/q/%D1%82%D0%B0%D0%B1%D1%8B/qid/278231/qp/1).