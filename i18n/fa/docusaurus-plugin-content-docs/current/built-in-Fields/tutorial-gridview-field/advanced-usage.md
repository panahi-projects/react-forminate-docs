---
sidebar_position: 3
---

# استفادهٔ پیشرفته

`GridViewField` در `react-forminate` از بارگذاری پویای داده از API با راهبردهای انعطاف‌پذیر صفحه‌بندی پشتیبانی می‌کند. این سند توضیح می‌دهد چگونه سناریوهای واقعی گوناگون را با شیء `dynamicOptions.pagination` پیکربندی کنید.

---

### 🧩 سفارشی‌سازی و استایل‌دهی {#-customization--styling}

- برای اعمال کلاس‌های Tailwind یا CSS از className، ‏itemsClassName و containerClassName استفاده کنید.
- برای استایل‌های درون‌خطی از styles، ‏itemsStyles و containerStyles استفاده کنید.
- افکت‌های hover را با itemsClassName اعمال کنید:

```ts
itemsClassName: "hover:shadow-lg transition-all";
```

### 🧠 وابستگی‌های پویا {#-dynamic-dependencies}

در endpoint از جای‌نگهدارهایی استفاده کنید که به مقدارهای فرم نگاشت می‌شوند:

```ts
dynamicOptions: {
  endpoint: "https://api.example.com/products?category={{categoryId}}&brand={{brandId}}"
}
```

جای‌نگهدارها هنگام دریافت دادهٔ GridView پر می‌شوند: هنگام mount و زمانی که کاربر صفحه را عوض می‌کند. `dependsOn` هنوز باعث دریافت دوبارهٔ دادهٔ GridView نمی‌شود.

### 🔁 تبدیل پاسخ {#-response-transformation}

پاسخ خام API را به قالب `label/value` تبدیل کنید:

```ts
transformResponse: (res) =>
  res.map((item) => ({
    label: item.name,
    value: item.code,
    image: item.imageUrl,
  }));
```

برای دسترسی به داده‌های تودرتو از `resultPath` استفاده کنید:

```ts
resultPath: "data.items";
```

### 🧭 مدیریت رویدادها {#-event-handling}

GridView هنوز مدیریت‌کننده‌های رویداد `onCustom*` مربوط به `BaseField` را فراخوانی نمی‌کند.

### ✅ اعتبارسنجی {#-validation}

از `required` و آرایهٔ استاندارد validation استفاده کنید:

```ts
required: true,
validation: [
  { custom: (val) => typeof val === "number" && val > 0 },
];
```

### 💬 نکته‌ها {#-tips}

- هر آیتم می‌تواند `label`، `value`، `image` و `price` داشته باشد. ویژگی‌های دیگر نادیده گرفته می‌شوند.

### 📎 فهرست بررسی یکپارچه‌سازی {#-integration-checklist}

- ✅ در اسکیمای خود از type: `"gridview"` استفاده کنید
- ✅ برای دریافت و تبدیل داده، `dynamicOptions` را تعیین کنید
- ✅ با استایل‌ها یا کلاس‌ها سفارشی‌سازی کنید
- ✅ صفحه‌بندی را با `pageMode`، `skipKey`، `limitKey` و مانند آن مدیریت کنید

---

به کمک نیاز دارید یا می‌خواهید مشارکت کنید؟

→ به [GitHub](https://github.com/panahi-projects/react-forminate/tree/main) سر بزنید <br/>
→ یک issue ثبت کنید یا PR باز کنید!
