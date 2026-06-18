---
title: Date and Time Input Popups
layout: default
---

In the API V7, it became possible to show date and time request popups (see the article “[Date and Time Request Popups]({{ site.baseurl }}/v7/en/DateTimePopups.html)”).

#### 1. Date Input Popup.

The date request popup is shown using the method [`DateTime? IViewManager.ShowDateNumpadPopup(DateTime selectedDate, string title)`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_UI_IViewManager_ShowDateNumpadPopup.htm)

![date-numpad-popup](../../../img/showDateTimePopup/DateNumpadPopup.png)

#### 2. Date and Time Input Popup.

The date and time request popup is shown using the method [`DateTime? IViewManager.ShowDateTimePopup(DateTime selectedDate, string title, DateTime minDate, DateTime maxDate)`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_UI_IViewManager_ShowDateTimePopup.htm)

![date-time-popup](../../../img/showDateTimePopup/DateTimePopup.png)

#### 3. Calendar Popup.

You can show the date input window in the form of a calendar. For this, the method [`DateTime? IViewManager.ShowCalendarPopup(DateTime selectedDate, string title, DateTime minDate, DateTime maxDate)`](https://syrve.github.io/front.api.sdk/v7/html/M_Resto_Front_Api_UI_IViewManager_ShowCalendarPopup.htm) has been added.

![calendar-popup](../../../img/showDateTimePopup/CalendarPopup.png)