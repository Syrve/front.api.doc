---
title: Added the ability to perform multiple operations in a continuous series
layout: default
---
In [`IOperationService`](https://syrve.github.io/front.api.sdk/v6/html/Methods_T_Resto_Front_Api_IOperationService.htm), the method [`ExecuteContinuousOperation`](https://syrve.github.io/front.api.sdk/v6/html/Overload_Resto_Front_Api_Extensions_OperationServiceExtensions_ExecuteContinuousOperation.htm) has been added, allowing multiple editing operations to be executed sequentially so that no foreign operations can intervene between them, which could trigger [`EntityAlreadyInUseException`](https://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Exceptions_EntityAlreadyInUseException.htm) or [`EntityModifiedException`](https://syrve.github.io/front.api.sdk/v6/html/T_Resto_Front_Api_Exceptions_EntityModifiedException.htm).
For more details, see the article on [data editing]({{ site.baseurl }}/v6/en/Data editing.html)