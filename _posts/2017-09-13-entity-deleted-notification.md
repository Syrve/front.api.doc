---
title: Notification of Entity Deletion
layout: default
---
Starting from V6, entity change events (for example, `INotificationService.OrderChanged`) also include the type of change (`EntityEventType`), which allows you to learn about the deletion of an object.