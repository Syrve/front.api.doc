---
title: Added name, seating capacity, and active status for tables
layout: default
---

For the convenience of online booking, information about tables can now be accompanied not only by a number but also by a textual name (description) and the number of seats. In addition, a frustrating oversight has been eliminated, which made it impossible to distinguish an active table from an inactive one (marked as deleted).


The type [`ITable`](https://syrve.github.io/front.api.sdk/v7/html/T_Resto_Front_Api_Data_Organization_Sections_ITable.htm) has acquired new fields:

* [`Name`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_ITable_Name.htm) — name,
* [`SeatingCapacity`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_ITable_SeatingCapacity.htm) — seating capacity,
* [`IsActive`](https://syrve.github.io/front.api.sdk/v7/html/P_Resto_Front_Api_Data_Organization_Sections_ITable_IsActive.htm) — whether the table is active.