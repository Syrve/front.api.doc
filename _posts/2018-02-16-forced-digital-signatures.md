---
title: Licensing — Digital Signature Requirement for Certain moduleId.
layout: default
---
Starting from version SyrveFront 6.0, plugins released by Syrve must have a special digital signature. This includes plugins developed internally by Syrve, as well as third-party plugins whose assembly and release are carried out through Syrve.

If a plugin is subject to digital signature protection (determined by `PluginLicenseModuleId`), it must be built on Syrve's internal build infrastructure to obtain a digital signature during the build process. If such a plugin does not have a special digital signature, the SyrveFront application will not launch it. For all other plugins, as before, having the appropriate license is sufficient.