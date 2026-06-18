---
title: Update on Methods for Adding Dishes in SamplePlugin
layout: default
---

The [SamplePlugin](https://github.com/syrve/front.api.sdk/tree/master/sample/v8) has updated the methods [AddProduct](https://github.com/syrve/front.api.sdk/blob/7909d838587ad7d0408b9bbe5881d566055b5ffc/sample/v8/Resto.Front.Api.SamplePlugin/EditorTester.cs#L364) and [AddCompoundItem](https://github.com/syrve/front.api.sdk/blob/7909d838587ad7d0408b9bbe5881d566055b5ffc/sample/v8/Resto.Front.Api.SamplePlugin/EditorTester.cs#L411), which are used to add regular and compound dishes to an order. These methods demonstrate the mechanism for adding dishes to an order that require the specification of certain fields (such as mandatory modifiers, size) exclusively within the current editing session. For more details, see [Data Editing]({{ site.baseurl }}/v6/en/Data editing.html).