---
title: Event for Changing Custom Plugin Data
layout: default
tags: v8
---

The V8 API has added an event for changing custom plugin data [`CustomDataChanged`](https://syrve.github.io/front.api.sdk/v8/html/P_Resto_Front_Api_INotificationService_CustomDataChanged.htm).

The notification parameter [`CustomDataChangedEventArgs`](https://syrve.github.io/front.api.sdk/v8/html/Properties_T_Resto_Front_Api_Data_Common_CustomDataChangedEventArgs.htm) consists of several fields:

- `Key` — the key of the custom data item;
- `Value` — the value of the custom data item;
- `EventType` — the type of event. It can be created, updated, or deleted.

Plugins subscribing to the event receive notifications only about custom data that was written/updated/removed by themselves or on other terminals by plugins with the same `moduleId`. If two different plugins with the same `moduleId` work with custom data, notifications will be sent to both.