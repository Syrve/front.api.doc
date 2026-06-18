---
title: Support for Dish Sizes in the API
layout: default
---
In 5.0, a new concept has been introduced — dish size (more details in the [separate article]({{ site.baseurl }}/v6/en/ProductScales)). Starting from V5, information about scales and dish sizes is published in the API, accordingly, for dishes in the order, you can specify the size: when adding through the `size` argument of the `AddOrderProductItem`/`AddOrderCompoundItem` methods, and later through the `ChangeOrderCookingItemSize` method.