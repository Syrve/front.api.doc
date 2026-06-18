---
title: Removed Dependency on System.Reactive
layout: default
tags: v9preview7 v9
---
The dependency on the System.Reactive.dll library has been removed from the V9 API.

This change helps to avoid version conflicts of Rx between plugins and syrveFront. If a plugin requires the Reactive Extensions library, it must include it independently.

