---
title: "مرجع Propهای GridView"
description: "جدول مرجع همهٔ propهای GridView در react-forminate: ویژگی‌های پایهٔ فیلد، dynamicOptions برای درخواست API و صفحه‌بندی، با نوع و مقدار پیش‌فرض."
sidebar_label: "Props"
sidebar_position: 4
---

# Props

`GridViewField` در `react-forminate` از بارگذاری پویای داده از API با راهبردهای انعطاف‌پذیر صفحه‌بندی پشتیبانی می‌کند. این سند توضیح می‌دهد چگونه سناریوهای واقعی گوناگون را با شیء `dynamicOptions.pagination` پیکربندی کنید.

---

## 🔧 مرجع Props {#-props-reference}

### **Propهای پایه (از `BaseField`)** {#base-props-from-basefield}

| نام Prop             | نوع                   | توضیحات                             |
| -------------------- | --------------------- | ----------------------------------- |
| `fieldId`            | `string`              | شناسهٔ یکتای فیلد.                  |
| `label`              | `string`              | برچسب فیلد.                         |
| `disabled`           | `boolean`             | آیتم‌ها قابل انتخاب نیستند؛ صفحه‌بندی همچنان کار می‌کند. |
| `required`           | `boolean`             | الزامی بودن فیلد                    |
| `className`          | `string`              | کلاس کانتینر گرید                   |
| `styles`             | `React.CSSProperties` | استایل‌های درون‌خطی کانتینر گرید    |
| `itemsClassName`     | `string`              | کلاس هر آیتم گرید                   |
| `itemsStyles`        | `React.CSSProperties` | استایل‌های درون‌خطی آیتم‌های گرید   |
| `classNames`         | `object`              | کلاس‌های بخش‌های `grid`، `gridItem`، `gridImage`، `gridLabel`، `gridPrice`، `pagination`، `pageButton`، `optionsStatus` و `optionsRetry` |
| `containerClassName` | `string`              | کلاس دربرگیرندهٔ کل فیلد            |
| `containerStyles`    | `React.CSSProperties` | استایل‌های دربرگیرندهٔ فیلد         |

### **`dynamicOptions` (دریافت پیشرفته از API)** {#dynamicoptions-advanced-api-fetching}

| نام Prop            | نوع                           | توضیحات                                                             |
| ------------------- | ----------------------------- | ------------------------------------------------------------------- |
| `endpoint`          | `string`                      | نشانی API برای دریافت داده. می‌تواند جای‌نگهدار `{{fieldId}}` داشته باشد. |
| `method`            | `"GET"`, `"POST"`, `"PUT"`, `"PATCH"` یا `"DELETE"` | متد HTTP (پیش‌فرض: `"GET"`).                      |
| `dependsOn`         | `string` یا `string[]`        | شناسهٔ فیلدها. با تغییر آن‌ها گرید از صفحهٔ اول دوباره بارگذاری می‌شود و انتخابی که در آن صفحه نباشد پاک می‌شود. |
| `params`            | `Record<string, string>`      | نام پارامتر query → `fieldId` که مقدار فعلی آن ارسال می‌شود.        |
| `headers`           | `Record<string, string>`      | هدرهای سفارشی اختیاری.                                              |
| `transformResponse` | `(res) => { label, value }[]` | تابع تبدیل پاسخ API.                                                |
| `resultPath`        | `string`                      | مسیر استخراج فهرست (مثلاً `data.items`).                            |
| `fetchOnInit`       | `boolean`                     | پیش‌فرض: `true`. با `false` گرید وقتی بارگذاری می‌شود که فیلدی در `dependsOn` تغییر کند. |
| `status`            | `object`                      | از نسخه 1.3.0: ‏`visible`، `loadingText`، `emptyText`، `errorText` و `retryText` که زیر گرید نمایش داده می‌شوند. [وضعیت‌های بارگذاری، خالی و ناموفق](../../advanced-features/dynamic-options.mdx#loading-empty-and-failed-states) را ببینید. |

### **`pagination` (صفحه‌بندی پویا)** {#pagination-dynamic-pagination}

| Prop           | نوع                  | توضیحات                                              |
| -------------- | -------------------- | ---------------------------------------------------- |
| `limit`        | `number`             | تعداد آیتم در هر صفحه (پیش‌فرض: 10)                  |
| `maxPage`      | `number`             | محدودیت اختیاری بیشینهٔ صفحه                         |
| `pageKey`      | `string`             | کلید صفحه (پیش‌فرض: "page")                          |
| `limitKey`     | `string`             | کلید limit (پیش‌فرض: "limit")                        |
| `skipKey`      | `string`             | در صورت استفاده از صفحه‌بندی مبتنی بر skip           |
| `pageMode`     | `"page"` یا `"skip"` | استفاده از حالت page یا skip                         |
| `startPage`    | `number`             | شمارهٔ اولین صفحه در API شما، مثلاً `0` (پیش‌فرض: 1) |
| `metadataPath` | `string`             | منسوخ شده و اثری ندارد. از `maxPage` استفاده کنید |
