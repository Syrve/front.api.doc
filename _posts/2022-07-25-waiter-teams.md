---
title: Waiter Teams
layout: default
tags: v8preview2 v8
---

The V8Preview2 API has introduced the ability to work with waiter teams.

A waiter team interface [`IWaiterTeam`](https://syrve.github.io/front.api.sdk/v8/html/T_Resto_Front_Api_Data_Device_IWaiterTeam.htm) has been added.

The API also now includes methods [`GetWaiterTeams`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_GetWaiterTeams.htm),
which allows you to retrieve a list of all teams, and [`TryGetWaiterTeamForUser`](https://syrve.github.io/front.api.sdk/v8/html/M_Resto_Front_Api_IOperationService_TryGetWaiterTeamForUser.htm),
which allows you to get the team to which an employee is assigned.

More details on the functioning of waiter teams can be found in the [`documentation`](https://en.syrve.help/articles/releasenotes/2022-summer/a/h2_442097477).