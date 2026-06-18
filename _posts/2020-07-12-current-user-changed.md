---
title: Information about the current user authorized on SyrveFront
layout: default
---

Starting from version V7Preview4, you can subscribe to notifications about changes to the current user on SyrveFront: [`CurrentUserChanged`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_INotificationService_CurrentUserChanged.htm).

At the time of subscription, the current user is returned. If no one is authorized on SyrveFront, `null` is returned.