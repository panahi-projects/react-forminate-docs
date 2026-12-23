---
title: "صفحه‌بندی GridView با skip و page"
description: "صفحه‌بندی فیلد GridView در react-forminate: حالت skip/limit و حالت شمارهٔ صفحه، نام پارامترهای درخواست، صفحهٔ شروع و مثال با API واقعی."
sidebar_label: "صفحه‌بندی"
sidebar_position: 2
---

# صفحه‌بندی

`GridViewField` در `react-forminate` از بارگذاری پویای داده از API با راهبردهای انعطاف‌پذیر صفحه‌بندی پشتیبانی می‌کند. این سند توضیح می‌دهد چگونه سناریوهای واقعی گوناگون را با شیء `dynamicOptions.pagination` پیکربندی کنید.

---

## 🔄 راهبردهای صفحه‌بندی {#-pagination-strategies}

کتابخانه از **دو حالت اصلی صفحه‌بندی** پشتیبانی می‌کند:

### صفحه‌بندی مبتنی بر `skip` (همان offset/limit) {#skip-based-pagination-aka-offsetlimit}

وقتی استفاده می‌شود که API پارامترهای query با نام `skip` و `limit` انتظار دارد.

```ts
pagination: {
  pageMode: "skip",    // Pagination mode ("skip" or "page")
  skipKey: "skip",     // The key used in the query string for skip
  limitKey: "limit",   // The key used for limit
  startPage: 1,        // Starting page number (used to calculate skip = (page - startPage) * limit)
  limit: 10             // Number of items per page
}
```

#### ✅ نمونهٔ API {#-example-api}

Endpoint: `https://dummyjson.com/products`<br />
_درخواست نهایی: `https://dummyjson.com/products?skip=4&limit=4`_

**نمونهٔ پیکربندی**

```ts
{
  fieldId: "products",
  label: "Products",
  type: "gridview",
  dynamicOptions: {
    endpoint: "https://dummyjson.com/products",
    resultPath: "products", // where the list exists in response
    pagination: {
      pageMode: "skip",
      skipKey: "skip",
      limitKey: "limit",
      startPage: 1,
      limit: 4
    },
    transformResponse: (res) => res.map((item) => ({
      label: item.title,
      value: item.id,
      image: item.thumbnail,
      price: item.price
    }))
  }
}
```

### صفحه‌بندی مبتنی بر `page` {#page-based-pagination}

وقتی استفاده می‌شود که API پارامترهای query با نام `page` و `per_page` (یا مشابه آن) انتظار دارد.

```ts
pagination: {
  pageMode: "page",        // Pagination mode ("skip" or "page")
  pageKey: "page",         // Query param for page number
  limitKey: "per_page",    // Query param for page size
  startPage: 1,            // Number of the first page in your API, e.g. 0
  limit: 4                 // Number of items per page
}
```

#### ✅ نمونهٔ API {#-example-api-1}

Endpoint: `https://reqres.in/api/users`<br />
_درخواست نهایی: `https://reqres.in/api/users?page=2&per_page=4`_

**نمونهٔ پیکربندی**

```ts
{
  fieldId: "users",
  label: "Users",
  type: "gridview",
  dynamicOptions: {
    endpoint: "https://reqres.in/api/users",
    resultPath: "data", // where the list exists in response
    pagination: {
      pageMode: "page",
      pageKey: "page",
      limitKey: "per_page",
      startPage: 1,
      limit: 4
    },
    transformResponse: (res) => res.map((item) => ({
      label: item.first_name + " " + item.last_name,
      value: item.id,
      image: item.avatar
    }))
  }
}
```
