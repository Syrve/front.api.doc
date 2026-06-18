---
title: Connecting Devices via Plugins (Experimental Feature)
layout: default
---
In version V6, it will be possible to connect equipment (initially scales and fiscal registrars) via plugins. The plugin will be able to register the types of devices it supports, and then the user will be able to add and configure the devices connected through the plugin in the Syrve Office application. This will allow the use of device models that the SyrveFront application does not directly support.

Currently, this feature is experimental, and within V6, the relevant parts of the API will undergo significant changes. Nevertheless, for early familiarization, two new plugins are already available in the SDK:

- Resto.Front.Api.SampleScalePlugin — an example plugin implementing integration with scales.
- Resto.Front.Api.SampleCashRegisterPlugin — demonstrates working with an arbitrary fiscal registrar.

For more details, see the separate [article]({{ site.baseurl }}/v6/en/Devices).