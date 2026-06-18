---
title: Kitchen Screen Settings in the API
layout: default
tags: v9
---

In [`IOperationService`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_IOperationService.htm), the method [`GetRestaurantKitchenSettings`](https://syrve.github.io/front.api.sdk/v9/html/M_Resto_Front_Api_IOperationService_GetRestaurantKitchenSettings.htm) has been added to retrieve the cooking mode and kitchen screen settings.

The method returns [`IRestaurantKitchenSettings`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_IRestaurantKitchenSettings.htm) with the following settings:

* `ServeDishesAsFastAsPossible` - serve dishes as quickly as possible or with simultaneous serving
* `CourseDishesCookingMode` - cooking mode for dishes using courses
* `Course2PrintToCookingDelay`, `Course3PrintToCookingDelay`, `Course4PrintToCookingDelay`, `HighCourseDelayInterval` - timings for courses
* `DishesOverdueInterval` - overdue interval for dishes
* `NotifyWaitersOnCookingComplete` - notify waiters when cooking is complete
* `PackedStatusOnCookingEnabled` - whether the order assembly process is enabled
* `TimePeakIntervals` - peak hour schedule

### See also

* [`IRestaurantKitchenSettings`](https://syrve.github.io/front.api.sdk/v9/html/T_Resto_Front_Api_Data_Organization_IRestaurantKitchenSettings.htm)