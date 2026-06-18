---
title: Added Methods for Checking and Requesting User Permissions
layout: default
---
The API V7 has added methods for checking user permissions ([`CheckPermission`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_CheckPermission.htm), [`CheckPermissions`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_CheckPermissions.htm)) and methods for requesting permissions ([`ShowCheckPermissionPopup`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_UI_IViewManager_ShowCheckPermissionPopup.htm), [`ShowCheckPermissionsPopup`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_UI_IViewManager_ShowCheckPermissionsPopup.htm)) (see the article “[Checking and Requesting Permissions]({{ site.baseurl }}/v7/en/CheckingPermissions.html)”).


For convenience, methods for obtaining the current user [`GetCurrentUser`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetCurrentUser.htm) and the current role [`GetStrictAccordanceToScheduleUserRole`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_IOperationService_GetStrictAccordanceToScheduleUserRole.htm) have been added.