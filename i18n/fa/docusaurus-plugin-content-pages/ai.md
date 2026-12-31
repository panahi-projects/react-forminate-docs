---
title: React-Forminate برای عامل‌های هوش مصنوعی
description: کل کتابخانهٔ react-forminate در یک صفحه برای عامل‌های هوش مصنوعی کدنویس و انسان‌ها. اسکیما، انواع فیلد، اعتبارسنجی، استایل، هوک‌ها و مثال کامل.
hide_table_of_contents: false
---

import AiToolbar from "@site/src/components/AiToolbar";

# React-Forminate برای عامل‌های هوش مصنوعی

همه آنچه برای ساخت فرم با **react-forminate 1.6.0** لازم دارید در یک صفحه: اسکیما، همه انواع فیلد، اعتبارسنجی، فیلدهای شرطی، گزینه‌ها از API، استایل‌دهی، هوک‌ها و فیلدهای سفارشی، همراه با مثال‌های کامل و اشتباه‌هایی که باید از آن‌ها پرهیز کرد.

این صفحه برای عامل‌های هوش مصنوعی کدنویس (Claude، ChatGPT، Copilot، Cursor و …) و برای انسان‌ها نوشته شده است. همین متن به‌صورت Markdown ساده در [llms-full.txt](https://react-forminate.netlify.app/llms-full.txt) و فهرست همه صفحه‌ها در [llms.txt](https://react-forminate.netlify.app/llms.txt) در دسترس است.

<AiToolbar />

## prompt برای عامل هوش مصنوعی شما {#prompt-for-your-ai-agent}

پیش از آنکه از عامل خود بخواهید فرمی بسازد، این متن را در آن قرار دهید:

```text
You are building forms with the npm package "react-forminate" (React, version 1.6.0).
Before you write any code, read the full reference:
https://react-forminate.netlify.app/llms-full.txt

Rules:
- Describe each form as one schema object (FormDataCollectionType) and render it
  with <DynamicForm formData={schema} onSubmit={(values, isValid) => ...} />.
- Use only the field types, props and validation rules in the reference. Do not invent props.
- onSubmit is called even when the form is invalid: always check isValid first.
- Import "react-forminate/styles.css" once, unless the project styles the forms
  with its own theme (FormThemeProvider with unstyled: true). With a "stepper"
  field, import "react-forminate/extras.css" too.
- In Next.js, a schema that contains functions must live in a "use client" component.
- If you write a schema as JSON, write a function as { "$fn": "(value) => value > 3" }
  and give the JSON to parseSchema. No fetch, async or outside variables in it: for a
  request, use an action in "events", and for the rest { "$host": "name" }.
- Check such JSON with validateSchema(JSON.parse(json), { parseSchema }) and fix every issue.
- Follow the "Rules of thumb" and "Known limits" sections of the reference.
```

### آن را به قوانین پروژه خود اضافه کنید {#add-it-to-your-project-rules}

برای اینکه همه عامل‌های یک پروژه از کتابخانه درست استفاده کنند، این متن را به `AGENTS.md`، `CLAUDE.md`، `.github/copilot-instructions.md` یا فایلی در `.cursor/rules/` اضافه کنید:

```markdown
## Forms
Forms are built with react-forminate (schema-driven). Reference for agents:
https://react-forminate.netlify.app/llms-full.txt
Write a schema, render it with DynamicForm, check isValid in onSubmit.
```

## قاعده‌های سرانگشتی {#rules-of-thumb}

اول این‌ها را بخوانید. بیشتر اشتباه‌ها از یکی از همین موارد ناشی می‌شود.

1. **هر فرم یک اسکیماست.** `formId` الزامی است و باید در صفحه یکتا باشد. هر فیلد به `fieldId` (یکتا در فرم) و `type` نیاز دارد.
2. **`onSubmit(values, isValid)` در هر ارسال فراخوانی می‌شود**، حتی وقتی فرم نامعتبر است. وقتی `isValid` برابر `false` است زود return کنید.
3. **فیلد `email` یا `url` خودش قالب را بررسی نمی‌کند.** `validation: [{ type: "email" }]` یا `validation: [{ type: "url" }]` را اضافه کنید.
4. **دو فیلد را با `equalTo` مقایسه کنید** و دقیقاً به این شکل بنویسید: `{ type: "equalTo", equalTo: "{{password}}" }`. آکولادهای دوتایی لازم‌اند؛ بدون آن‌ها متن همان‌طور که هست مقایسه می‌شود.
5. **فیلدهای پنهان و غیرفعال اعتبارسنجی نمی‌شوند** و فرزندان یک `group` یا `container` پنهان یا غیرفعال نیز همین‌طور. مقادیرشان **در `values` باقی می‌ماند**: پیش از ارسال خودتان آن‌ها را حذف کنید.
6. **شرط روی فیلدی که هنوز مقداری ندارد** (`null` یا `undefined`) **نادرست است**، حتی با `not_equals`. برای اینکه فیلد دست‌نخورده هم به حساب بیاید، بنویسید `{ not: { dependsOn, condition: "equals", value } }`.
7. **فیلدهایی که هرگز تغییر نکرده‌اند و `_defaultValue` ندارند در `values` وجود ندارند.**
8. **`dynamicOptions` فقط با `fetchOnInit: true` خودبه‌خود بارگذاری می‌شود**، یا وقتی فیلدی در `dependsOn` تغییر کند. فقط `gridview` بدون آن هم بارگذاری می‌شود.
9. **`group` به `label` نیاز دارد** (یک `fieldset` با `legend` رندر می‌کند).
10. **ویژگی‌های محاسباتی همگام (synchronous) هستند.** کارهای async باید در `dynamicOptions`، در یک قانون اعتبارسنجی `custom` (می‌تواند Promise برگرداند) یا در کد خودتان باشند.
11. **تم، `mergeClassNames` و کامپوننت‌هایی را که به تم می‌دهید بیرون از کامپوننت React خود تعریف کنید** تا در هر رندر دوباره ساخته نشوند.
12. **استایل‌ها:** `react-forminate/styles.css` را یک بار import کنید (یا برای Tailwind، `react-forminate/layered.css` را). با فیلد `stepper`، ‏`react-forminate/extras.css` (یا `react-forminate/extras-layered.css`) را هم import کنید: بدون آن کسی نمی‌بیند کدام مرحله فعلی، انجام‌شده یا قفل است. با تمی که `unstyled: true` دارد، هیچ‌چیز import نکنید.
13. **Next.js:** تابع‌ها نمی‌توانند از server component به client component منتقل شوند. اسکیمای دارای تابع را در فایلی با `"use client"` قرار دهید. JSON می‌تواند از سرور بیاید، از نسخه 1.6.0 با تابع‌های ذخیره‌شده هم: `parseSchema` را در client component فراخوانی کنید.
14. **اولین قانون اعتبارسنجی ناموفق برنده است.** قانون‌ها را از عمومی به خاص مرتب کنید.
15. **فیلدهای خالی که `required` نیستند همه قانون‌های دیگر را رد می‌کنند.**
16. **اسکیمایی را که کد خودتان ننوشته است** (از API، کاربر یا مدل زبانی) با `validateSchema` بررسی کنید و `allowedOrigins` را تنظیم کنید. بخش «اسکیما از منابع نامطمئن» را ببینید.
17. **داده را در `onSubmit` بفرستید**، نه در `onClick` یک دکمهٔ ارسال: فقط `onSubmit` منتظر گزینه‌های وابسته می‌ماند.
18. **برای فرم چندمرحله‌ای از یک فیلد `multiStep` استفاده کنید** (از نسخه 1.4.0). مرحله‌ها را با `visibility` یا چند فرم جدا نسازید. برای نمایش مرحله‌ها یک فیلد `stepper` اضافه کنید (از نسخه 1.5.0) و خودتان آن را نسازید.
19. **`visibility` از مرحله رد می‌شود، `stepLocked` کاربر را پشت آن نگه می‌دارد و `disabled` هیچ‌کدام** (از نسخه 1.5.0). قفل، محافظت نیست: سرور هم باید آن را بررسی کند.
20. **هر شیء قانون فقط یک نوع بررسی انجام می‌دهد** (`{ type: "password" }` و `{ notEqualTo: … }` دو قانون‌اند). برای مقایسه با فیلدهای دیگر از `"{{fieldId}}"` در یک حد، از `when` یا از `dependsOn` روی قانون `custom` استفاده کنید (از نسخه 1.6.0).
21. **برای پرس‌وجو هنگام تغییر، از دست رفتن فوکوس یا کلیک، از یک action در `events` استفاده کنید** (از نسخه 1.6.0) و آدرس را در ویژگی `allowedEndpoints` فهرست کنید. بدون این ویژگی چیزی فرستاده نمی‌شود. ارسال فرم همچنان جایش در `onSubmit` است.

## نصب {#install}

```bash
npm install react-forminate
```

React نسخه 18 یا جدیدتر لازم است. پکیج وابستگی دیگری ندارد (از نسخه 1.3.0).

```tsx
import "react-forminate/styles.css"; // once, e.g. in main.tsx or app/layout.tsx
```

## یک فرم حداقلی {#a-minimal-form}

```tsx
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "contact",
  fields: [
    { fieldId: "name", type: "text", label: "Name", required: true },
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
      validation: [{ type: "email" }]
    },
    {
      fieldId: "topic",
      type: "select",
      label: "Topic",
      options: ["Sales", "Support", "Other"]
    },
    { fieldId: "message", type: "textarea", label: "Message", rows: 4 }
  ]
};

export const ContactForm = () => (
  <DynamicForm
    formData={formData}
    onSubmit={(values, isValid) => {
      if (!isValid) return;
      console.log(values); // { name: "…", email: "…", topic: "Sales", message: "…" }
    }}
  />
);
```

## اسکیما {#schema}

```ts
interface FormDataCollectionType {
  formId: string;            // Required, unique on the page
  title?: string;            // Kept with the schema; not rendered
  description?: string;      // Kept with the schema; not rendered
  fields: FormFieldType[];   // Required
  options?: FormOptions;     // See "Form options"
  baseUrl?: string;          // Put before relative dynamicOptions endpoints
}
```

### ویژگی‌های DynamicForm {#dynamicform-props}

| Prop | نوع | توضیحات |
|------|------|-------------|
| `formData` | `FormDataCollectionType` | اسکیما. الزامی |
| `onSubmit` | `(values, isValid) => void` | در هر ارسال، پس از اعتبارسنجی فرم فراخوانی می‌شود |
| `isLoading` | `boolean` | دکمهٔ ارسال داخلی را غیرفعال می‌کند و روی آن `submit.loadingText` یا "Submitting..." را نشان می‌دهد |
| `formId` | `string` | شناسه فرم برای هوک‌ها. بر `formData.formId` اولویت دارد |
| `customProvider` | `React.FC` | Provider خودتان به‌جای `FormProvider` داخلی (پیشرفته) |
| `allowedOrigins` | `string[]` | از نسخه 1.2.0. ‏`dynamicOptions` فقط می‌تواند از origin خود صفحه و این originها درخواست کند. اگر تنظیم نشود: هر سایتی. از نسخه 1.6.0 درخواست‌های `events`، تصویرهای `content` و پیش‌نمایش‌های `file` را هم محدود می‌کند. اسکیما نمی‌تواند آن را تنظیم کند. درون یک `FormProvider`، آن را روی بیرونی‌ترین `FormProvider` بگذارید |
| `allowedEndpoints` | `string[]` | از نسخه 1.6.0. آدرس‌هایی که درخواست‌های `events` می‌توانند به آن‌ها بروند: `"/api/forms/"` با هر چه زیر آن است، `"/api/lookup"` فقط خودش. اگر تنظیم نشود، رویدادها چیزی نمی‌فرستند. فقط به‌صورت prop، و اگر `FormProvider` دارید روی بیرونی‌ترین آن‌ها |
| `onRequest` | `(url, init) => RequestInit or false or void` | از نسخه 1.6.0. پیش از هر درخواست اسکیما فراخوانی می‌شود، درخواست‌های `dynamicOptions` هم. `url` همیشه آدرس کامل است. آنچه باید اضافه شود را برمی‌گرداند، مثلاً `{ headers }`، یا `false` برای رد کردن. می‌تواند async باشد |

### گزینه‌های فرم {#form-options}

همه اختیاری‌اند و در `formData.options` قرار می‌گیرند.

| گزینه | پیش‌فرض | توضیحات |
|--------|---------|-------------|
| `validateFieldsOnBlur` | `true` | `true`: فیلد هنگام از دست دادن فوکوس و سپس با هر تغییر اعتبارسنجی می‌شود. `false`: هنگام تایپ اعتبارسنجی می‌شود |
| `scrollOnErrorValidation` | `false` | هنگام ارسال و پس از پایان کل بررسی، به اولین فیلد نامعتبر اسکرول می‌کند و فوکوس را به آن می‌برد. فرم `multiStep` این کار را خودش می‌کند |
| `theme` | ندارد | یک `FormTheme` فقط برای همین فرم (بخش استایل‌دهی را ببینید) |
| `disableDefaultStyling` | `false` | کلید قدیمی‌تر که کلاس‌های پیش‌فرض کنترل‌ها را حذف می‌کند. `theme.unstyled` را ترجیح دهید |
| `layout` | block | `{ layoutType: "grid", layoutConfig }` (بخش چیدمان را ببینید) |
| `submit` | نمایان | `{ visible, text, disabled, loadingText, className, styles, containerClassName, containerStyles, component }` |
| `debounce` | `500` | از نسخه 1.3.0. میلی‌ثانیه از یک تغییر تا اعتبارسنجی آن و درخواست‌های وابسته. `debounce` خود فیلد اولویت دارد. بخش گزینه‌ها از API را ببینید |
| `dynamicOptionsStatus` | نمایان | از نسخه 1.3.0. `{ visible, loadingText, emptyText, errorText, retryText }`: آنچه فیلدهای دارای `dynamicOptions` زیر خود نشان می‌دهند |
| `skeleton` | نمایان | `{ visible, component }`: جانگهداری که هنگام بارگذاری یک نوع فیلد نمایش داده می‌شود |
| `loading` | نمایان | `{ visible, component }`: لایه‌ای که هنگام بارگیری فیلدهای درخواستی نمایش داده می‌شود |

```ts
options: {
  validateFieldsOnBlur: true,
  scrollOnErrorValidation: true,
  submit: { text: "Create account", className: "btn btn-primary" },
  layout: { layoutType: "grid" }
}
```

- `submit.visible: false` دکمه را پنهان می‌کند (به‌جای آن از یک فیلد `button` یا دکمه خودتان استفاده کنید).
- `submit.component` element شما را به‌جای دکمه رندر می‌کند. دکمه‌ای با `type="submit"` درون آن فرم را مثل همیشه ارسال می‌کند.
- متن پیش‌فرض دکمه ارسال "Submit" است.
- `submit.disabled` (از نسخه 1.3.0) یک boolean، یک شرط (بخش فیلدهای شرطی را ببینید) یا یک مقدار محاسباتی می‌گیرد. تا وقتی برقرار است، فرم به هیچ شکلی ارسال نمی‌شود؛ بخش ارسال را ببینید.
- این لایه `position: absolute` دارد: به container فرم `position: relative` بدهید.

## ویژگی‌های مشترک فیلدها {#common-field-properties}

همه انواع فیلد این‌ها را می‌پذیرند.

| ویژگی | نوع | توضیحات |
|----------|------|-------------|
| `fieldId` | `string` | الزامی. کلید در `values` و `errors` و همچنین `id` کنترل |
| `type` | `string` | الزامی. یک نوع داخلی یا نوعی که خودتان ثبت کرده‌اید |
| `label` | `string` یا محاسباتی | متن برچسب |
| `description` | `string` یا محاسباتی | متن راهنمایی زیر کنترل |
| `required` | `boolean`، شرط یا محاسباتی | بررسی الزامی‌بودن و یک `*` به برچسب اضافه می‌کند |
| `requiredMessage` | `string` یا محاسباتی | پیام هنگام خالی بودن فیلد الزامی. پیش‌فرض: "This field is required." |
| `validation` | `FieldValidationRule[]` یا محاسباتی | بخش اعتبارسنجی را ببینید |
| `visibility` | `boolean`، شرط یا محاسباتی | بخش فیلدهای شرطی را ببینید. پیش‌فرض: نمایان |
| `disabled` | `boolean`، شرط یا محاسباتی | کنترل را غیرفعال می‌کند و اعتبارسنجی آن را رد می‌کند. روی `group` یا `container` همه فیلدهای داخل آن را در بر می‌گیرد |
| `_defaultValue` | هر نوع | مقدار اولیه |
| `debounce` | `number` | از نسخه 1.3.0. میلی‌ثانیه از تغییر این فیلد تا اعتبارسنجی آن و درخواست‌هایی که به آن وابسته‌اند. پیش‌فرض: `options.debounce` یا 500 |
| `placeholder` | `string` یا محاسباتی | برای فیلدهای متنی و selectها |
| `className` | `string` یا محاسباتی | کلاس‌های کنترل |
| `containerClassName` | `string` | کلاس‌های wrapper فیلد |
| `labelClassName` | `string` یا محاسباتی | کلاس‌های برچسب |
| `classNames` | object | کلاس‌های هر بخش، مثلاً `{ label: "…", error: "…" }` (بخش استایل‌دهی را ببینید) |
| `styles`, `containerStyles`, `labelStyles` | `CSSProperties` | استایل‌های inline. `styles` برای خود کنترل است |
| `errorClassName`, `errorStyles` | | کلاس‌ها و استایل‌های پیام خطا |
| `descriptionClassName`, `descriptionStyles` | | کلاس‌ها و استایل‌های توضیحات |
| `errorComponent` | `ComponentType` با prop به نام `error` | پیام خطا را رندر می‌کند |
| `descriptionComponent` | `ComponentType` | توضیحات را رندر می‌کند |
| `disableDefaultStyling` | `boolean` | کلاس‌های پیش‌فرض این کنترل را حذف می‌کند |
| `gridColumn`, `gridRow` | `number` یا `string` | ستون‌ها و ردیف‌هایی که فیلد در چیدمان grid اشغال می‌کند |
| `offsetColumnStart`, `offsetColumnEnd` | `number` یا `string` | ستون‌های خالی پیش یا پس از فیلد |
| `offsetColumnStartStyles`, `offsetColumnEndStyles` | `CSSProperties` | استایل‌های ناحیه‌های خالی |
| `offsetStartChildren`, `offsetEndChildren` | `ReactNode` | محتوای ناحیه‌های خالی |
| `events` | object | callbackهای رویداد، یا actionها به‌صورت داده (بخش رویدادها را ببینید) |
| `aria-*`, `role` | | به کنترل فرستاده می‌شوند، با نام‌هایی مثل `ariaLabel` هم کار می‌کنند و بر مقدارهای خود کتابخانه اولویت دارند |
| `meta`, `extraProps` | object | داده آزاد برای کد خودتان و فیلدهای سفارشی |

هر ویژگی معتبر دیگر HTML در اسکیما، مانند `autoComplete`، `inputMode`، `maxLength` یا `enterKeyHint`، به کنترل فرستاده می‌شود.

## انواع فیلد {#field-types}

| `type` | رندر می‌کند | مقدار در `values` |
|--------|---------|-------------------|
| `text`, `email`, `password`, `tel`, `url`, `search` | `input` | `string` |
| `number` | `input type="number"` | `number`؛ پس از خالی شدن `""` |
| `date` | `input type="date"` | `string`، `"YYYY-MM-DD"` |
| `textarea` | `textarea` | `string` |
| `select` | `select` | `string`: `value` گزینه انتخاب‌شده، به‌صورت متن |
| `multiSelect` | منوی بازشوی قابل جستجو با تگ‌ها | آرایه‌ای از مقادیر |
| `radio` | گروه radio | `value` گزینه انتخاب‌شده، همان‌طور که نوشته‌اید (عدد، عدد می‌ماند) |
| `checkbox` | یک checkbox، یا در صورت داشتن `options` یک گروه | تکی: به‌طور پیش‌فرض `"true"` / `""`؛ گروه: آرایه مقادیر انتخاب‌شده، همان‌طور که نوشته‌اید |
| `file` | ورودی فایل | بسته به `storageFormat` (پیش‌فرض: `File`، یا با `multiple` آرایه `File[]`) |
| `group` | `fieldset` با `legend` پیرامون `fields` | خودش مقداری ندارد |
| `container` | جعبه چیدمان پیرامون `fields` | خودش مقداری ندارد |
| `multiStep` | نمایش `fields` یکی‌یکی و به‌صورت مرحله، با «Next» و «Back» (از نسخه 1.4.0) | خودش مقداری ندارد |
| `stepper` | مرحله‌های فیلد `multiStep` با وضعیتشان، قابل کلیک (از نسخه 1.5.0) | بدون مقدار |
| `gridview` | شبکه‌ای از کارت‌ها از یک API، با صفحه‌بندی | مقدار مورد انتخاب‌شده |
| `button` | `button` | بدون مقدار |
| `content` | متن، تصویر یا محتوای React | بدون مقدار |
| `spacer` | فضای خالی | بدون مقدار |

فیلدهای درون `group`، `container` و `multiStep` مقادیر خود را به‌صورت تخت (flat) و با `fieldId` خودشان در `values` ذخیره می‌کنند.

### گزینه‌ها {#options}

`select`، `multiSelect`، `radio` و `checkbox` ویژگی `options` می‌پذیرند:

```ts
options: ["Red", "Green"]                                    // value = label
options: [{ value: "de", label: "Germany" }, { value: 1, label: "One" }]
options: [{ value: "vip", label: "VIP (sold out)", disabled: true }]   // radio, and checkbox since 1.4.0
```

گزینه‌ها می‌توانند از مقادیر دیگر محاسبه شوند (ویژگی‌های محاسباتی را ببینید) یا با `dynamicOptions` از یک API بارگذاری شوند (`select`، `multiSelect`، `radio`، `checkbox`، `gridview`).

### فیلدهای متنی {#text-like-fields}

`text`، `number`، `email`، `password`، `tel`، `url`، `search`: `placeholder`، `autoComplete`، `autoFocus`، `autoCorrect`، `autoCapitalize`، `spellCheck`، `step` (برای number)، `min`، `max`، `maxLength`، `inputMode`، … (ویژگی‌های HTML منتقل می‌شوند).

### textarea {#textarea}

`rows`، `cols`، `placeholder`، `maxLength`، `wrap`.

### date {#date}

یک ورودی تاریخ بومی. بازه را با یک قانون اعتبارسنجی محدود کنید: `{ minDate: "2025-01-01", maxDate: "2025-12-31" }`.

### select {#select}

| Prop | توضیحات |
|------|-------------|
| `options` | گزینه‌ها (بالا را ببینید) |
| `placeholder` | اولین گزینه، که خالی است. پیش‌فرض: "Select an option" |
| `dynamicOptions` | بارگذاری گزینه‌ها از یک API |

مقداری که میان گزینه‌ها نباشد، متن راهنما را نشان می‌دهد.

### multiSelect {#multiselect}

همه ویژگی‌های `select`، به‌علاوه:

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `placeholder` | "Select options" | متنی که وقتی چیزی انتخاب نشده نمایش داده می‌شود |
| `showClearAll` | `false` | دکمه "Clear all" را نشان می‌دهد |
| `debounceSearch` | ندارد | میلی‌ثانیه تأخیر پیش از فیلتر شدن فهرست |
| `icons` | داخلی | از نسخه 1.6.0. `{ chevron, remove, check }`: هر کدام یک عنصر React، یک کامپوننت یا متن، و در JSON ذخیره‌شده `{ "$host": "name" }` |

برای محدود کردن تعداد انتخاب‌ها از قانون‌های `{ minItems: 1 }` / `{ maxItems: 3 }` استفاده کنید.

### radio {#radio}

| Prop | توضیحات |
|------|-------------|
| `options` | گزینه‌های انتخابی |
| `dynamicOptions` | بارگذاری گزینه‌ها از یک API (از نسخه 1.3.0) |
| `layout` | `"inline"` (پیش‌فرض) یا `"column"` |
| `itemsClassName`, `itemsStyles` | کلاس‌ها و استایل‌های هر گزینه |
| `innerItemsClassName`, `innerItemsStyles` | کلاس‌ها و استایل‌های درون هر گزینه |

### checkbox {#checkbox}

بدون `options`، **یک** checkbox است (مثلاً «قوانین را می‌پذیرم»)؛ با `options` یک گروه است و آرایه ذخیره می‌کند.

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `options` | ندارد | آن را به گروه تبدیل می‌کند |
| `dynamicOptions` | ندارد | بارگذاری گزینه‌ها از یک API (از نسخه 1.3.0). این هم آن را به گروه تبدیل می‌کند |
| `singlePositiveAnswerValue` | `"true"` | مقدار checkbox تکی انتخاب‌شده. می‌تواند `true` باشد |
| `singleNegativeAnswerValue` | `""` | مقدار checkbox تکی انتخاب‌نشده. می‌تواند `false` باشد |
| `layout` | `"column"` | برای چیدمان در یک ردیف `"inline"` |

checkbox تکی `required` باید انتخاب شود، مقدار حالت انتخاب‌نشده آن هرچه باشد.

```ts
{
  fieldId: "terms",
  type: "checkbox",
  label: "I accept the terms",
  required: true,
  requiredMessage: "Please accept the terms.",
  singlePositiveAnswerValue: true,
  singleNegativeAnswerValue: false
}
```

### file {#file}

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `accept` | ندارد | `"image/*"` یا `["image/png", ".pdf"]` |
| `multiple` | `false` | اجازه انتخاب چند فایل |
| `maxSizeMB` | ندارد | بیشترین حجم فایل. خودش یک قانون اعتبارسنجی اضافه می‌کند |
| `minFiles` | ندارد | کمترین تعداد فایل. خودش یک قانون اعتبارسنجی اضافه می‌کند |
| `fileTypes` | ندارد | نوع‌های MIME مجاز. خودش یک قانون اعتبارسنجی اضافه می‌کند |
| `preview` | `true` | فایل‌های انتخاب‌شده را با دکمه حذف فهرست می‌کند؛ تصویرها با `blobUrl` و `base64` نمایش داده می‌شوند. از نسخه 1.6.0، اگر `allowedOrigins`، `allowedEndpoints` یا `onRequest` تنظیم شده باشد، سایت تصویر ذخیره‌شده، مثلاً CDN، باید در `allowedOrigins` باشد |
| `storageFormat` | `"file"` | آنچه ذخیره می‌شود: `file`، `fileList`، `base64`، `blobUrl`، `arrayBuffer`، `metadata` |
| `icons` | ندارد | از نسخه 1.6.0. `{ upload, remove }`: ‏`upload` پیش از ورودی می‌آید و `remove` جای متن "Remove" را می‌گیرد. مقدارها مانند `multiSelect` |
| `onUpload`, `onRemove` | | `(files, fieldId)` پس از انتخاب فایل‌ها و `(file, fieldId)` پس از حذف یک فایل. مقدارها را همان‌طور که ذخیره شده‌اند می‌گیرند |
| `onError` | | `(error, file)` وقتی فایلی قابل خواندن نیست |

مقادیر `File` را با `FormData` ارسال کنید، نه با `JSON.stringify`.

### group {#group}

```ts
{
  fieldId: "address",
  type: "group",
  label: "Address",               // Required: the legend
  legendClassName: "font-semibold",
  fields: [
    { fieldId: "street", type: "text", label: "Street" },
    { fieldId: "city", type: "text", label: "City" }
  ]
}
```

### container {#container}

یک جعبه چیدمان که برچسبی از خود ندارد.

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `fields` | | فیلدهای فرزند |
| `as` | `"div"` | تگ مجاز (بخش content را ببینید) یا کامپوننتی که رندر می‌شود، مثلاً `"section"` |
| `columns` | `1` | ستون‌های grid خودش |
| `gap` | `16` | فاصله بر حسب px |
| `header`, `footer` | ندارد | `ReactNode` پیش و پس از فیلدها |
| `itemsParentAttributes` | ندارد | برای هر فرزند، بر اساس `fieldId`: `{ colSpan, className, style, … }` برای خانه آن فرزند |

```ts
{
  fieldId: "name-row",
  type: "container",
  columns: 2,
  gap: 12,
  itemsParentAttributes: { bio: { colSpan: 2 } },
  fields: [
    { fieldId: "first", type: "text", label: "First name" },
    { fieldId: "last", type: "text", label: "Last name" },
    { fieldId: "bio", type: "textarea", label: "Bio" }
  ]
}
```

### multiStep {#multistep}

از نسخه 1.4.0. محتوای `fields` را به‌صورت مرحله و یکی‌یکی نشان می‌دهد. هر مرحله یک `group` یا `container` است. هر فرم می‌تواند یک `multiStep` داشته باشد.

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `fields` | | مرحله‌ها |
| `nextText`, `backText` | `"Next"`, `"Back"` | متن دکمه‌ها. مرحلهٔ آخر به‌جای «Next» دکمهٔ ارسال خود فرم (`options.submit`) را نشان می‌دهد |
| `progressText` | `"Step {{current}} of {{total}}"` | خط بالای مرحله. می‌تواند `{{current}}`، `{{total}}` و `{{label}}` (برچسب مرحله) را در خود داشته باشد. `""` آن را پنهان می‌کند. عددها همیشه با رقم‌های لاتین‌اند |
| `onStepChange` | ندارد | `({ stepId, current, total }) => void`: هنگام نمایش اولین مرحله و هر بار که یکی از این‌ها تغییر کند فراخوانی می‌شود. نمی‌تواند مرحله را عوض کند |
| `initialStep` | مرحلهٔ اول | مقدار `fieldId` مرحله‌ای که فرم با آن شروع می‌شود و پس از بازنشانی به آن برمی‌گردد (از نسخه 1.5.0) |
| `lockedText` | `"You can't continue yet: a step is locked."` | متن کنار «Next» تا وقتی مرحله‌ای قفل‌شده جلوی کاربر را گرفته است (از نسخه 1.5.0) |

```ts
{
  fieldId: "wizard",
  type: "multiStep",
  nextText: "Continue",
  fields: [
    {
      fieldId: "account", type: "group", label: "Account",
      fields: [
        { fieldId: "email", type: "email", label: "Email", required: true, validation: [{ type: "email" }] },
        { fieldId: "kind", type: "select", label: "Type", options: ["person", "company"] }
      ]
    },
    {
      fieldId: "company", type: "group", label: "Company",
      visibility: { dependsOn: "kind", condition: "equals", value: "company" },   // skipped unless true
      fields: [{ fieldId: "vat", type: "text", label: "VAT", required: true }]
    },
    {
      fieldId: "confirm", type: "group", label: "Confirm",
      fields: [{ fieldId: "terms", type: "checkbox", label: "I agree", required: true }]
    }
  ]
}
```

- **«Next»** و Enter فقط مرحلهٔ فعلی را اعتبارسنجی می‌کنند، منتظر قانون‌های ناهمگام می‌مانند و در صورت خطا در همان مرحله می‌مانند و فوکوس را به اولین خطای آن می‌برند. `onSubmit` فراخوانی نمی‌شود. **«Back»** چیزی را اعتبارسنجی نمی‌کند و همهٔ مقدارها و فایل‌های انتخاب‌شده را نگه می‌دارد.
- **`onSubmit` فقط از مرحلهٔ آخر فراخوانی می‌شود**، با مقدارهای همهٔ مرحله‌ها. در این لحظه کل فرم دوباره بررسی می‌شود: اگر مرحله‌ای قبلی خطا داشته باشد باز می‌شود و `onSubmit(values, false)` همچنان فراخوانی می‌شود.
- **شرط را روی خود مرحله بگذارید**، نه روی همهٔ فیلدهایش؛ وگرنه مرحله خالی نمایش داده می‌شود. فیلدهای مرحله‌ای که از آن رد می‌شویم اعتبارسنجی نمی‌شوند، ولی مقدارهایی که قبلاً وارد شده‌اند در `values` می‌مانند.
- **`disabled` روی یک مرحله جلوی آن را نمی‌گیرد**: فیلدهایش فقط‌خواندنی می‌شوند و اعتبارسنجی نمی‌شوند، و کاربر همچنان از آن می‌گذرد. برای کنار گذاشتن مرحله از `visibility` استفاده کنید.
- `options.submit.disabled` فقط جلوی مرحلهٔ آخر را می‌گیرد. `resetForm` به مرحلهٔ اول برمی‌گردد.
- فیلدهای بیرون از `multiStep` در همهٔ مرحله‌ها دیده می‌شوند و فقط هنگام ارسال بررسی می‌شوند.
- در یک مرحله دکمه‌ای با `buttonType: "submit"` نگذارید: همان کار «Next» را می‌کند.
- کاربر با فیلد `stepper` (پایین‌تر) به یک مرحله می‌پرد. کد نمی‌تواند مرحله‌ای را باز کند و فقط می‌تواند `initialStep` را تعیین کند.

**مرحله‌های قفل‌شده** (از نسخه 1.5.0). `stepLocked` روی یک مرحله `true`، `false`، یک شرط یا یک تابع می‌گیرد. تا وقتی برقرار است، نه «Next» و نه `stepper` به آن مرحله یا بعد از آن نمی‌رسند و فرم ارسال نمی‌شود:

```ts
{
  fieldId: "wizard", type: "multiStep",
  lockedText: "Payment opens after the approval.",
  fields: [
    // ...
    {
      fieldId: "payment", type: "group", label: "Payment",
      stepLocked: { not: { dependsOn: "approved", condition: "equals", value: "yes" } },
      fields: [/* ... */]
    }
  ]
}
```

- اگر مرحلهٔ فعلی قفل شود، کاربر هنوز می‌تواند آن را ویرایش کند و «Back» را بزند، ولی نمی‌تواند ادامه دهد یا فرم را ارسال کند. دکمهٔ `buttonType: "submit"` هم متوقف می‌شود و `onClick` آن فراخوانی نمی‌شود.
- وقتی کاربر مرحله‌ای بعدتر را دیده باشد، قفل جلوی چیزی را نمی‌گیرد: «Next» و «Back» از روی مرحلهٔ قفل‌شده رد می‌شوند.
- **قفل، محافظت نیست.** سرور باید آن را بررسی کند.
- همیشه `not` را با `equals` بنویسید، نه `not_equals`: این شرط برای فیلد بدون مقدار نادرست است، پس مرحله از ابتدا باز می‌ماند.
- مرحله‌ای را چون تمام شده است قفل نکنید: اگر مرحلهٔ آخر باشد، فرم ارسال نمی‌شود. قفل را به فیلدی در همان مرحله وابسته نکنید: پس از «Back» مقدار را نمی‌توان درست کرد.
- آنچه نتوان ارزیابی کرد (شرط معیوب، تابعی که خطا می‌دهد) قفل به حساب می‌آید.

**نمایش پیشرفت بیرون از فرم.** تابع نمی‌تواند بخشی از JSON باشد، پس `onStepChange` را در کد خود اضافه کنید:

```tsx
const [step, setStep] = useState({ current: 1, total: 3 });
const formData = useMemo<FormDataCollectionType>(() => ({
  formId: "signup",
  fields: [{ fieldId: "wizard", type: "multiStep", progressText: "", onStepChange: setStep, fields: steps }]
}), []);

return (
  <>
    <p role="status">Step {step.current} of {step.total}</p>
    <DynamicForm formData={formData} onSubmit={(values, isValid) => isValid && save(values)} />
  </>
);
```

### stepper {#stepper}

از نسخه 1.5.0. مرحله‌های فیلد `multiStep` همان فرم را با وضعیتشان نشان می‌دهد و با کلیک باز می‌کند. `react-forminate/extras.css` را یک بار import کنید: بدون آن فقط یک فهرست ساده است که حالت مرحله‌ها را فقط به صفحه‌خوان‌ها می‌گوید.

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `variant` | `"numbers"` | `"numbers"`، `"dots"`، `"bar"` یا `"tabs"` |
| `orientation` | `"horizontal"` | `"horizontal"` یا `"vertical"`. ‏`bar` همیشه افقی است |
| `allow` | `"visited"` | کلیک چه چیزی را باز می‌کند: `"none"`، `"visited"` (مرحله‌های قبلی و آن‌هایی که دیده شده‌اند) یا `"any"` (همهٔ مرحله‌ها تا مرحلهٔ قفل‌شده) |
| `for` | تنها `multiStep` فرم | مقدار `fieldId` فیلد `multiStep` |
| `ariaLabel` | مقدار `label`، وگرنه `"Steps"` | نام برای صفحه‌خوان‌ها |
| `doneText`, `errorText`, `lockedText` | `"completed"`, `"has errors"`, `"locked"` | آنچه صفحه‌خوان به نام مرحله اضافه می‌کند. با `lockedText` فیلد `multiStep` یکی نیست |

```ts
// Above the steps. Set progressText: "" on the multiStep to hide "Step 1 of 3"
fields: [
  { fieldId: "nav", type: "stepper" },
  { fieldId: "wizard", type: "multiStep", progressText: "", fields: steps }
]

// Vertical, beside the steps; it moves above them where there is no room
fields: [{
  fieldId: "row", type: "container", as: "div",
  styles: { display: "flex", flexWrap: "wrap", gap: "1rem 2rem" },
  itemsParentAttributes: {
    nav: { style: { flex: "1 1 10rem" } },
    wizard: { style: { flex: "3 1 16rem" } }
  },
  fields: [
    { fieldId: "nav", type: "stepper", orientation: "vertical" },
    { fieldId: "wizard", type: "multiStep", fields: steps }
  ]
}]
```

- نام مرحله‌ها همان `label` آن‌هاست. به هر مرحله یکی بدهید.
- رفتن به عقب چیزی را بررسی نمی‌کند. رفتن به جلو مرحلهٔ فعلی و مرحله‌های میان راه را بررسی می‌کند و اولین مرحلهٔ دارای خطا را باز می‌کند.
- در جای باریک فقط مرحلهٔ فعلی برچسبش را نشان می‌دهد؛ `tabs` افقی اسکرول می‌شود. برای مرحله‌های زیاد یا برچسب‌های بلند از `tabs` یا نوار عمودی استفاده کنید.
- متغیرهای CSS: `--form-stepper-color`، `--form-stepper-on-color`، `--form-stepper-error`، `--form-stepper-line`، `--form-stepper-size`. پیش‌فرض رنگ‌ها توکن‌های `--rf-*` است.
- هر `stepperItem` ویژگی‌های `data-state` (`upcoming`، `visited`، `done` یا `error`)، `data-current` و `data-locked` را دارد، مثلاً `data-[state=done]:text-green-600` در Tailwind.

### button {#button}

| Prop | پیش‌فرض | توضیحات |
|------|---------|-------------|
| `text` | | متن دکمه |
| `buttonType` | `"button"` | `"button"`، `"submit"` یا `"reset"` |
| `onClick` | | `(event, values, isValid) => void`. `isValid` فقط از طرف دکمه submit فرستاده می‌شود |
| `variant` | ندارد | `primary`، `secondary`، `tertiary`، `link` |
| `size` | ندارد | `small`، `medium`، `large` |
| `loading` | `false` | حالت بارگذاری را نشان می‌دهد و دکمه را غیرفعال می‌کند |
| `icon`, `iconPosition` | `"left"` | یک آیکون، در `"left"` یا `"right"` متن |
| `iconSize`, `iconColor`, `iconBackgroundColor` | ندارد | اندازه آیکون به px و رنگ‌های آن |

دکمه‌ای با `buttonType: "submit"` فرم را مانند دکمه داخلی ارسال می‌کند، پس `onSubmit` فرم اجرا می‌شود. تا وقتی `options.submit.disabled` برقرار است، این دکمه غیرفعال است (از نسخه 1.3.1). بازنشانی، یا «Back» در فرم `multiStep`، هنگام اجرای یک قانون ناهمگام کند ارسال آن را لغو می‌کند: نه `onClick` فراخوانی می‌شود و نه `onSubmit` (از نسخه 1.4.0). تا وقتی مرحله‌ای قفل‌شده جلوی کاربر را گرفته باشد هم همین‌طور است (از نسخه 1.5.0). دکمه `"reset"` فرم را بازنشانی می‌کند.

### content {#content}

متن، تصویر یا محتوای React میان فیلدها.

```ts
{ fieldId: "note", type: "content", as: "p", content: "All prices include VAT." }
```

`content` می‌تواند محاسباتی باشد: `content: ({ values }) => "Total: " + values.qty * 10`. پیش‌فرض `as` برابر `"div"` است.

تصویر، از نسخه 1.6.0:

```ts
{ fieldId: "logo", type: "content", src: "https://cdn.example.com/logo.svg", alt: "Example Ltd", width: 96, height: 96 }
```

- `src` آدرسی با `http(s)`، آدرسی نسبی یا `data:image/…` است. جانگهدار نمی‌گیرد و محاسبه‌شدنی نیست. آدرس `blob:` را هرگز ذخیره نکنید.
- همیشه `alt` را بنویسید، و اگر تصویر فقط تزئینی است `""`. ‏`width` و `height` پیکسل یا درصدند.
- `styles: { marginInlineStart: "auto" }` آن را به انتهای جای خودش می‌برد. همراه با `content` یا `as`، هر دو در یک عنصر قرار می‌گیرند و تصویر اول می‌آید.
- با `allowedOrigins`، `allowedEndpoints` یا `onRequest`، فقط سایت‌هایی که `dynamicOptions` می‌تواند استفاده کند و `data:` کار می‌کنند.

`as` در `content`، `container`، `group` و `spacer` از میان نام تگ‌ها فقط این‌ها را می‌پذیرد: `div`, `span`, `p`, `section`, `article`, `main`, `header`, `footer`, `aside`, `nav`, `fieldset`, `h1` تا `h6`, `ul`, `ol`, `li`, `blockquote`, `pre`, `code`, `small`, `strong`, `em`, `label`, `figure`, `figcaption`، و `hr` در یک `content` یا `spacer` خالی. هر تگ دیگری به‌صورت `div` رندر می‌شود و در کنسول هشدار ثبت می‌شود. برای عنصر دیگری، مانند لینک، یک کامپوننت React بدهید.

### spacer {#spacer}

```ts
{ fieldId: "gap1", type: "spacer", height: 24 }   // width defaults to "100%", height to 16
```

### gridview {#gridview}

کارت‌هایی که از یک API بارگذاری می‌شوند، برای انتخاب یک مورد (مثلاً یک محصول یا یک طرح).

```ts
{
  fieldId: "plan",
  type: "gridview",
  label: "Choose a plan",
  dynamicOptions: {
    endpoint: "https://api.example.com/plans",
    transformResponse: (res) =>
      res.items.map((p) => ({ value: p.id, label: p.name, image: p.image, price: p.price })),
    pagination: { limit: 6 }
  }
}
```

موردها به شکل `{ value, label, image?, price? }` یا رشته ساده هستند. gridview هنگام mount شدن داده را دریافت می‌کند، مگر اینکه `fetchOnInit: false` باشد. وقتی فیلدی در `dependsOn` تغییر کند، به صفحه اول برمی‌گردد، دوباره بارگذاری می‌کند و انتخابی را که در آن صفحه نیست پاک می‌کند. زیر گرید نشان می‌دهد که در حال بارگذاری، خالی یا ناموفق است (بخش گزینه‌ها از API را ببینید).

## ویژگی‌های محاسباتی {#computed-props}

این ویژگی‌ها می‌توانند **از مقادیر فرم محاسبه شوند**: `label`، `required`، `disabled`، `visibility`، `className`، `options`، `placeholder`، `validation`، `requiredMessage`، `content`، از نسخه 1.3.0 `description` و `labelClassName`، و از نسخه 1.5.0 `stepLocked` روی یک مرحله.

سه روش برای نوشتن آن‌ها:

```ts
// 1. A plain value
required: true

// 2. A function: the values it reads are tracked for you
required: ({ values }) => values.contact === "phone"

// 3. An object with the fields it depends on
required: { fn: ({ values }) => values.contact === "phone", dependsOn: ["contact"] }
```

تابع `{ fieldId, values, fieldSchema, formSchema }` را دریافت می‌کند و باید مقدار را **به‌صورت همگام** برگرداند. تابعی که promise برگرداند یا خطا بدهد (throw؛ از نسخه 1.3.1، پیش از آن فرم را از کار می‌انداخت) با یک هشدار در کنسول نادیده گرفته می‌شود: اگر `defaultValue` داده باشید از آن استفاده می‌شود، وگرنه ویژگی تنظیم‌نشده حساب می‌شود. در این حالت `required` فعال می‌ماند، `options` فهرست خالی است، فیلدی که `visibility` آن خطا بدهد نمایش داده می‌شود و اگر `options.submit.disabled` یا `stepLocked` خطا بدهد فرم قابل ارسال نیست. تابعی که خطا داده است با تغییر هر مقداری دوباره اجرا می‌شود.

```ts
{
  fieldId: "city",
  type: "select",
  label: ({ values }) => (values.country === "us" ? "State" : "City"),
  options: ({ values }) => citiesByCountry[values.country] ?? [],
  disabled: ({ values }) => !values.country,
  placeholder: ({ values }) => (values.country ? "Pick one" : "Pick a country first")
}
```

وقتی `options` محاسباتی تغییر کند، مقدار انتخاب‌شده‌ای که دیگر ارائه نمی‌شود پاک می‌شود.

## فیلدهای شرطی {#conditional-fields}

`visibility` یک فیلد را نشان می‌دهد یا پنهان می‌کند. از نسخه 1.3.0، `disabled`، `required` و `options.submit.disabled` هم همین شرط‌ها را می‌گیرند، و از نسخه 1.5.0 `stepLocked` روی یک مرحله. برای قانون‌های ساده از شرط و برای بقیه موارد از تابع استفاده کنید:

```ts
// Object: shown when "hasCar" equals "yes"
visibility: { dependsOn: "hasCar", condition: "equals", value: "yes" }

// Combined (since 1.3.0): and, or, not
visibility: {
  or: [
    { dependsOn: "hasCar", condition: "equals", value: "yes" },
    { not: { dependsOn: "country", condition: "equals", value: "de" } }
  ]
}

// Function: any logic
visibility: ({ values }) => values.age >= 18 && values.country !== "de"
```

| `condition` | وقتی درست است که مقدار `dependsOn` … |
|-------------|----------------------------------------|
| `equals` / `not_equals` | برابر `value` باشد / نباشد |
| `greater_than`, `greater_than_or_equal` | بزرگ‌تر (یا مساوی) باشد |
| `less_than`, `less_than_or_equal` | کوچک‌تر (یا مساوی) باشد |
| `contains` / `not_contains` | `value` را داشته باشد / نداشته باشد: بخشی از یک متن، یا یک مورد کامل از آرایه |
| `in` / `not_in` | یکی از مقادیر آرایه `value` باشد / نباشد |

- عددهای داخل متن هم عدد حساب می‌شوند: `"9"` از `18` کوچک‌تر است و `"1"` با `1` برابر است.
- با `dependsOn` آرایه‌ای، `equals` و مقایسه‌ها وقتی درست‌اند که **هر یک** از فیلدها منطبق باشد؛ `not_equals`، `not_contains` و `not_in` وقتی که **هیچ‌کدام** منطبق نباشد، حتی تا وقتی همه دست‌نخورده‌اند. اگر باید همهٔ فیلدها منطبق باشند، از `and` استفاده کنید.
- با یک `dependsOn` تکی، تا وقتی آن مقدار `null` یا `undefined` باشد هر شرطی نادرست است، `not_equals` هم. در این حالت `{ not: { … condition: "equals" … } }` درست است. فیلد متنی خالی‌شده یا checkbox بدون تیک `""` را نگه می‌دارد که یک مقدار حساب می‌شود.
- شرط `empty` / `not_empty` وجود ندارد: از تابع استفاده کنید، `({ values }) => !!values.email`.
- `in` و `not_in` به `value` آرایه‌ای نیاز دارند: `{ dependsOn: "plan", condition: "in", value: ["a", "b"] }`.
- یک checkbox تکی هنگام انتخاب شدن `"true"` (یا `singlePositiveAnswerValue` شما) را ذخیره می‌کند: `{ dependsOn: "newsletter", condition: "equals", value: "true" }`.
- `visibility` روی `group` یا `container` همه فیلدهای آن را پنهان می‌کند.

**ترکیب شرط‌ها** (از نسخه 1.3.0): `{ and: [...] }` وقتی درست است که همه بخش‌ها درست باشند، `{ or: [...] }` وقتی که دست‌کم یکی درست باشد، و `{ not: condition }` وقتی که شرط نادرست باشد. هر object یکی از این سه را می‌گیرد؛ آن‌ها را هر طور بخواهید تودرتو کنید، تا 1000 بخش.

```ts
{
  fieldId: "vatId",
  type: "text",
  label: "VAT ID",
  required: {
    and: [
      { dependsOn: "customerType", condition: "equals", value: "business" },
      { not: { dependsOn: "country", condition: "in", value: ["US", "CA"] } }
    ]
  },
  disabled: { dependsOn: "status", condition: "equals", value: "locked" }
}
```

**شرط معیوب** (بخشی جا افتاده، فهرست خالی یا عملگر ناشناخته) فیلد را نشان می‌دهد؛ فقط شرط تکی با عملگر ناشناخته آن را پنهان می‌کند. در `required` فیلد الزامی می‌ماند، در `disabled` فیلد فعال می‌ماند و در `options.submit.disabled` فرم قابل ارسال نیست. فقط وقتی اثر دارد که نتیجه به آن وابسته باشد. `validateSchema` آن را گزارش می‌کند.

## اعتبارسنجی {#validation}

`validation` فهرستی از قانون‌هاست. به ترتیب اجرا می‌شوند و اولین قانون ناموفق خطا را تعیین می‌کند.

```ts
validation: [
  { minLength: 3, message: "At least 3 characters" },
  { pattern: "^[a-z0-9_]+$", message: "Lowercase letters, digits and _ only" }
]
```

| قانون | بررسی می‌کند | پیام پیش‌فرض |
|------|--------|-----------------|
| `required: true` روی فیلد | خالی نبودن (checkbox تکی الزامی باید انتخاب شود) | "This field is required." (یا `requiredMessage`) |
| `{ type: "email" }` | قالب ایمیل | "Invalid email format." |
| `{ type: "url" }` | URL. گزینه‌ها: `requireAbsolute`، `requireHttps`، `allowRelative`، `validateAs: "ip"` یا `"ipPort"` | "Invalid URL format" |
| `{ minLength, maxLength }` | طول متن | "Length must be minimum N characters" / maximum |
| `{ min, max }` | بازه عددی | "Value must be minimum N" / maximum |
| `{ minDate, maxDate }` | بازه تاریخ، مثلاً `"2025-01-01"` | "Date must be after …" / before |
| `{ minItems, maxItems }` | تعداد موردها (multiSelect، گروه checkbox، فایل‌ها) | "Array must contain minimum N items" / maximum |
| `{ pattern: "regex" }` | عبارت منظم، به‌صورت رشته | "Pattern validation failed." |
| `{ type: "password" }` | قدرت رمز. پیش‌فرض‌ها: `minLength: 8`، و `requireUpperCase`، `requireLowerCase`، `requireNumber`، `requireSpecialChar` همگی `true`؛ `specialCharsPattern` | موارد کم‌شده را فهرست می‌کند |
| `{ type: "equalTo", equalTo: "{{fieldId}}" }` | برابر بودن با مقدار فیلد دیگر. `caseSensitive` (پیش‌فرض `true`). `equalTo` می‌تواند `(values) => value` هم باشد | "Values do not match." |
| `{ notEqualTo: "{{fieldId}}" }` | از نسخه 1.6.0. تفاوت با فیلد دیگر، مقدار ثابت یا `(values) => value`. اینجا `5` و `"5"` برابرند | "Values must not match." |
| `{ integer: true }` | از نسخه 1.6.0. عدد صحیح | "Value must be a whole number." |
| `{ multipleOf: 0.5 }` | از نسخه 1.6.0. مضرب یک عدد | "Value must be a multiple of N." |
| `{ custom: (value) => boolean }` | بررسی خودتان. می‌تواند Promise برگرداند | "Custom validation failed." |
| `{ type: "number" }`, `"array"`, `"date"` | نوع مقدار | |
| `maxSizeMB`، `minFiles`، `fileTypes` روی فیلد `file` | فایل‌ها | برای شما اضافه می‌شود |

هر قانون یک `message` می‌پذیرد. قانون‌ها بر اساس `type` یا اولین کلیدی که دارند انتخاب می‌شوند (`minLength`/`maxLength` ← طول، `min`/`max` ← عدد و به همین ترتیب)، پس در هر قانون فقط یک نوع بررسی قرار دهید.

```ts
// Confirm password
{
  fieldId: "confirm",
  type: "password",
  label: "Repeat password",
  required: true,
  validation: [{ type: "equalTo", equalTo: "{{password}}", message: "Passwords don't match" }]
}

// Password strength with your own rules
validation: [{ type: "password", minLength: 10, requireSpecialChar: false }]

// Async check against your API
validation: [{
  custom: async (value) => (await fetch(`/api/username-free?u=${value}`)).ok,
  message: "This username is taken"
}]
```

**قانون‌هایی که از فیلدهای دیگر استفاده می‌کنند** (از نسخه 1.6.0):

```ts
validation: [
  { minDate: "{{startDate}}", message: "Must not be before the start date" },
  { minLength: 5, when: { dependsOn: "country", condition: "equals", value: "DE" } },
  { custom: (value, { budget }) => Number(value) <= budget, dependsOn: ["budget"], message: "Over your budget" }
]
```

- `"{{fieldId}}"`، به شرطی که کل متن باشد، مقدار فیلد دیگری است در `minLength`، `maxLength`، `min`، `max`، `multipleOf`، `minDate`، `maxDate`، `minItems` و `maxItems`. تا وقتی آن فیلد خالی است، حدی وجود ندارد. مقدار فیلد پنهان هم به حساب می‌آید: اگر نباید، یک `when` اضافه کنید.
- `when` روی هر قانون داخلی یک شرط می‌گیرد (بخش فیلدهای شرطی را ببینید). قانون تا وقتی شرط برقرار است اعمال می‌شود، و اگر شرط معیوب باشد هم. نمی‌تواند فیلدی را الزامی کند: شرط را به `required` بدهید.
- `dependsOn` مقدار فیلدهای فهرست‌شده را به‌عنوان آرگومان دوم به تابع `custom` می‌دهد. بدون آن، تابع فقط مقدار فیلد خودش را می‌گیرد.
- وقتی مقداری تغییر کند، فیلدهایی که قانونشان از آن استفاده می‌کند دوباره بررسی می‌شوند، اگر پیش‌تر بررسی شده باشند.

برای بررسی‌ای که چند فرم مشترک دارند، استراتژی خودتان را ثبت کنید. این استراتژی همه مقدارها را می‌گیرد:

```ts
import { validationEngine } from "react-forminate";

validationEngine.registerStrategy("iban", {
  validate: (value, rule, values) => ({
    isValid: /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(String(value).replace(/\s/g, "")),
    message: rule.message || "Invalid IBAN"
  })
});

// In a field
validation: [{ type: "iban" }]
```

**زمان اجرای اعتبارسنجی**

- با `validateFieldsOnBlur: true` (پیش‌فرض): وقتی فیلد برای اولین بار فوکوس را از دست می‌دهد و سپس با هر تغییر (با تأخیر 500 ms برای هر فیلد، یا به اندازهٔ `debounce`).
- با `validateFieldsOnBlur: false`: با هر تغییر هنگام تایپ.
- گروه‌های `checkbox` و `radio`: وقتی کاربر از گروه خارج شود، نه بین گزینه‌های آن.
- هنگام ارسال: همه فیلدهای نمایان و فعال.
- با «Next» در فرم `multiStep`: فیلدهای نمایان و فعال مرحلهٔ فعلی.
- فیلدهای خالی که `required` نیستند همه قانون‌ها را با موفقیت می‌گذرانند. فیلدهای پنهان و غیرفعال اعتبارسنجی نمی‌شوند.

## گزینه‌ها از API {#options-from-an-api}

`dynamicOptions` گزینه‌های `select`، `multiSelect`، `radio`، `checkbox` یا `gridview` را بارگذاری می‌کند (`radio` و `checkbox` از نسخه 1.3.0).

```ts
{
  fieldId: "country",
  type: "select",
  label: "Country",
  dynamicOptions: {
    endpoint: "https://api.example.com/countries",
    fetchOnInit: true,
    transformResponse: (res) => res.map((c) => ({ value: c.code, label: c.name }))
  }
},
{
  fieldId: "city",
  type: "select",
  label: "City",
  dynamicOptions: {
    endpoint: "https://api.example.com/countries/{{country}}/cities",
    dependsOn: "country",
    resultPath: "data.items",
    transformResponse: (items) => items.map((c) => ({ value: c.id, label: c.name }))
  }
}
```

| کلید | پیش‌فرض | توضیحات |
|-----|---------|-------------|
| `endpoint` | | الزامی. URL؛ `{{fieldId}}` با مقدار آن فیلد جایگزین و URL-encode می‌شود، مگر اینکه در ابتدای آدرس باشد. آدرس نسبی پس از `baseUrl` اسکیما قرار می‌گیرد |
| `method` | `"GET"` | `GET`، `POST`، `PUT`، `PATCH`، `DELETE`. بدنه‌ای ارسال نمی‌شود؛ مقادیر در URL قرار می‌گیرند |
| `headers` | ندارد | headerهای درخواست، مثلاً `Authorization` |
| `params` | ندارد | پارامترهای query از روی فیلدها: `{ q: "searchField" }` عبارت `?q=<value of searchField>` را اضافه می‌کند |
| `dependsOn` | ندارد | شناسه یک یا چند فیلد. تغییر آن گزینه‌ها را دوباره دریافت می‌کند و انتخابی را که دیگر ارائه نمی‌شود پاک می‌کند |
| `fetchOnInit` | `false` | هنگام mount شدن فرم بارگذاری می‌کند. برای selectی که به چیزی وابسته نیست لازم است |
| `resultPath` | ندارد | مسیر فهرست در پاسخ، مثلاً `"data.items"`. پیش از `transformResponse` اعمال می‌شود |
| `transformResponse` | ندارد | `(response) => { value, label }[]` یا `string[]` |
| `pagination` | `limit: 10` | `{ limit, pageKey: "page", limitKey: "limit", pageMode: "page" or "skip", skipKey: "skip", startPage: 1, maxPage }` |
| `cacheTime` | `30000` | میلی‌ثانیه پیش از آنکه همان درخواست دوباره فرستاده شود |
| `forceRefresh` | `false` | کش را نادیده می‌گیرد |
| `status` | مقدار فرم | از نسخه 1.3.0. `{ visible, loadingText, emptyText, errorText, retryText }` برای این فیلد. کلید به کلید بر `options.dynamicOptionsStatus` اولویت دارد |

- بدون `transformResponse`، پاسخ (پس از `resultPath`) باید از قبل به شکل `{ value, label }[]` یا `string[]` باشد.
- هر درخواست پارامترهای query به نام `page` و `limit` دارد (به‌طور پیش‌فرض `?page=1&limit=10`).
- درخواست ناموفق (همچنین وضعیت 4xx یا 5xx) یک بار دیگر تلاش می‌شود، سپس گزینه‌ها خالی می‌مانند، فیلد آن را اعلام می‌کند و خطا در log ثبت می‌شود. پاسخی که فهرست نباشد هم خطاست.
- مقدار فیلد `password` هرگز در درخواست قرار نمی‌گیرد، نه در `endpoint` و نه در `params`، و از نسخه 1.6.0 مال فرم دیگری با همان `FormProvider` هم نه. مقدارهای یک درخواست روی هم حداکثر 100,000 نویسه دارند، وگرنه ناموفق حساب می‌شود.
- با prop به نام `allowedOrigins`، درخواست به originی که در فهرست نیست فرستاده نمی‌شود و ناموفق حساب می‌شود.
- اگر فیلدی در `dependsOn` در میانهٔ یک درخواست تغییر کند، پاسخ قدیمی نادیده گرفته می‌شود (به‌طور مطمئن از نسخه 1.3.1).
- درخواست‌ها در مرورگر انجام می‌شوند، حتی با SSR.
- گزینه‌هایی که به شبکه نیاز ندارند بهتر است به‌صورت `options` محاسباتی نوشته شوند (ویژگی‌های محاسباتی را ببینید).

### گزینه‌های در حال بارگذاری، خالی و ناموفق {#loading-empty-and-failed-options}

از نسخه 1.3.0، فیلدی که `dynamicOptions` دارد یک خط زیر خود نشان می‌دهد که صفحه‌خوان‌ها هم آن را می‌خوانند: "Loading..." (پس از 0.3 ثانیه و در `gridview` بلافاصله)، "No options available." یا "The options could not be loaded." همراه با دکمه "Try again". متن‌ها را برای فرم، یا برای یک فیلد در `dynamicOptions.status` تنظیم کنید:

```ts
options: {
  dynamicOptionsStatus: { loadingText: "…", emptyText: "…", errorText: "…", retryText: "…" }  // visible: false turns it off
}
```

- آن را با بخش‌های `optionsStatus` و `optionsRetry` در تم استایل‌دهی کنید.
- وضعیت را با `useFormMeta().dynamicOptionsState[fieldId]` بخوانید: `"loading"`، `"failed"` یا `undefined`. فهرست بارگذاری‌شدهٔ خالی یعنی `dynamicOptions[fieldId]` بدون هیچ موردی.
- درخواست دوبارهٔ همان گزینه‌ها پس از پایان `cacheTime` چیزی نشان نمی‌دهد و اگر شکست بخورد گزینه‌ها می‌مانند.

### تأخیر (debounce) {#debounce}

`debounce` (از نسخه 1.3.0) روی فیلدی قرار می‌گیرد که کاربر در آن تایپ می‌کند، یا برای همه فیلدها در `options`. هر چیزی جز عدد 0 یا بزرگ‌تر نادیده گرفته می‌شود.

```ts
options: { debounce: 300 },
fields: [{ fieldId: "query", type: "text", label: "Search", debounce: 800 }]
```

وقتی تنظیم شود، با هر مقداری:

- فیلد وابسته‌ای که `fetchOnInit: true` دارد هم منتظر می‌ماند. بدون آن، چنین فیلدی با هر کلید یک درخواست می‌فرستد.
- ارسال فرم درخواست‌های باقی‌ماندهٔ فیلدهای وابسته را بلافاصله می‌فرستد و منتظر پاسخ می‌ماند، پس هرگز انتخابی را که دیگر ارائه نمی‌شود نمی‌فرستد. پس از درخواست ناموفق، انتخاب قبلی پاک می‌شود و ارسال ادامه پیدا می‌کند.
- **روی سرور برای این endpointها مهلت زمانی (timeout) بگذارید.** کتابخانه مهلتی نمی‌گذارد: endpointی که هیچ‌وقت پاسخ ندهد ارسال را تا بازنشانی فرم نگه می‌دارد و دکمه هم آن را نشان نمی‌دهد.

ارسال فرم همیشه آخرین مقدارها را اعتبارسنجی می‌کند، با `debounce` یا بدون آن.

## چیدمان {#layout}

به‌طور پیش‌فرض هر فیلد یک ردیف کامل می‌گیرد. برای داشتن ستون، grid دوازده‌ستونه را فعال کنید:

```ts
options: { layout: { layoutType: "grid" } },
fields: [
  { fieldId: "first", type: "text", label: "First name", gridColumn: 6 },
  { fieldId: "last", type: "text", label: "Last name", gridColumn: 6 },
  { fieldId: "zip", type: "text", label: "ZIP", gridColumn: 4 },
  { fieldId: "city", type: "text", label: "City", gridColumn: 8 },
  { fieldId: "code", type: "text", label: "Code", gridColumn: 6, offsetColumnStart: 3, offsetColumnEnd: 3 }
]
```

- `layoutType`: `"grid"`، `"flex"` یا `"block"` (پیش‌فرض).
- `layoutConfig` مقادیر CSS می‌پذیرد: `gridTemplateColumns` (پیش‌فرض `"repeat(12, 1fr)"`)، `columnGap` (پیش‌فرض `"1rem"`)، `rowGap`، `gap`، `alignItems`، …
- `gridColumn` تعداد ستون‌هایی است که فیلد اشغال می‌کند (پیش‌فرض: کل ردیف).
- برای چیدمان واکنش‌گرا به‌جای آن از کلاس‌ها استفاده کنید: `theme.classNames.fields: "grid gap-4 sm:grid-cols-2"` و `containerClassName: "sm:col-span-2"` (بخش استایل‌دهی را ببینید).
- `container` (با `columns`) و `group` به بخش‌هایی از فرم ساختار می‌دهند.

## رویدادها {#events}

callbackها در `events` قرار می‌گیرند. این‌ها علاوه بر پردازش خود کتابخانه اجرا می‌شوند:

```ts
{
  fieldId: "email",
  type: "email",
  label: "Email",
  events: {
    onCustomBlur: (event, fieldId, values, fieldSchema, formSchema) => { // others also get errors as 6th argument
      console.log(fieldId, values[fieldId]);
    }
  }
}
```

موارد موجود: `onCustomChange`، `onCustomBlur`، `onCustomFocus`، `onCustomKeyDown`، `onCustomKeyUp`، `onCustomClick`، `onCustomMouseEnter`، `onCustomMouseLeave`، `onCustomMouseDown`، `onCustomContextMenu`، `onCustomSearch` (multiSelect: `(options, selected, fieldId, searchText)`)، `onCustomUpload`، `onCustomRemove` (file)، `onCustomChangeItems`، `onCustomAddItems`، `onCustomRemoveItems`.

برای مقداردهی فیلد دیگر هنگام تغییر یک فیلد، `setValue` را از `useFormActions` فراخوانی کنید (بخش هوک‌ها را ببینید) یا ویژگی‌های فیلد دیگر را محاسباتی کنید. از نسخه 1.6.0 یک action هم می‌تواند این کار را بکند.

### actionها و درخواست‌ها هنگام رویدادها {#actions-and-requests-on-events}

از نسخه 1.6.0، هر مورد در `events` می‌تواند به‌جای تابع، داده باشد: یک شیء action، یا فهرستی که به ترتیب انجام می‌شود. در JSON هم کار می‌کند.

```tsx
const formData = {
  formId: "return",
  fields: [
    { fieldId: "order", type: "text", label: "Order number" },
    {
      fieldId: "find", type: "button", text: "Find the order",
      events: {
        onCustomClick: {
          request: { endpoint: "/api/orders/{{order}}", loadingText: "Looking for it…" },
          onSuccess: {
            set: { name: "{{$response.customer.name}}" },
            setOptions: { item: "{{$response.items}}" },
            message: "Found {{$response.items.length}} items.", tone: "success"
          },
          onError: {
            if: { dependsOn: "$status", condition: "equals", value: 404 },
            then: { message: "There is no such order.", tone: "error" },
            else: { message: "Please try again later.", tone: "error" }
          }
        }
      }
    },
    { fieldId: "name", type: "text", label: "Name" },
    { fieldId: "item", type: "select", label: "Item", options: [] }
  ]
};

<DynamicForm formData={formData} allowedEndpoints={["/api/orders/"]} />
```

| action | کارش (در یک شیء، به همین ترتیب) |
|--------|--------------|
| `set` | `{ fieldId: value }`. مقدارها را تعیین و بررسی می‌کند؛ `onCustomChange` آن فیلد را فراخوانی نمی‌کند |
| `setOptions` | `{ fieldId: list }` برای `select`، `multiSelect`، `radio` یا `checkbox` بدون `dynamicOptions`: متن‌ها یا `{ value, label, disabled }` |
| `message`, `tone` | متنی زیر فیلد تا وقتی مقدارش تغییر کند. `tone`: ‏`"info"`، `"success"`، `"error"`. هرگز جلوی ارسال را نمی‌گیرد |
| `run` | `({ fieldId, value, values, response, status, signal }) => actions`. می‌تواند async باشد |
| `if`, `then`, `else` | یک شرط. `dependsOn` می‌تواند `"$response.found"` یا `"$status"` باشد، بدون آکولاد |
| `request`, `onSuccess`, `onError` | `request` این‌ها را می‌گیرد: `endpoint`، `method` (`GET`)، `query`، `body` (JSON)، `headers`، `delay`، `timeout` (حداکثر 30000 ms) و `loadingText` |

- **`allowedEndpoints` لازم است**: بدون آن هیچ رویدادی چیزی نمی‌فرستد. اگر `allowedOrigins` هم دارید، سایت دیگر باید در هر دو باشد.
- جانگهدارها: `"{{fieldId}}"`، و پس از پاسخ `"{{$response.a.b}}"` و `"{{$status}}"`. مقداری که فقط یک جانگهدار است نوع خود را نگه می‌دارد. در `endpoint` به‌صورت URL-encode قرار می‌گیرند.
- `onError` پس از خطای شبکه، وضعیت بیرون از 200 تا 299، پایان مهلت، ریدایرکت، آدرس ردشده و پاسخی که JSON نیست اجرا می‌شود. بدون آن، فیلد متن "The request failed. Please try again." را نشان می‌دهد.
- برای زمان تایپ کاربر `delay` را تنظیم کنید: هر رویداد تازه آن را از نو شروع می‌کند. رویداد تازه‌تر، بازنشانی یا تغییر مقدار فرستاده‌شده درخواست را لغو می‌کند.
- `headers` در اسکیما فقط `Accept`، `Accept-Language` و `Content-Type` است. توکن را در ویژگی `onRequest` و پس از بررسی `url` اضافه کنید: `new URL(url).origin === location.origin`. ‏`url` هرگز با `/` شروع نمی‌شود.
- با `allowedEndpoints` یا `onRequest` و بدون `allowedOrigins`، ‏`dynamicOptions` فقط به سایت خودتان و سایت‌های `allowedEndpoints` دسترسی دارد.
- هر رویداد حداکثر 10 درخواست می‌فرستد، و آدرس همراه با `query` حداکثر 100,000 نویسه دارد. رمز عبور هرگز فرستاده نمی‌شود. سرور شما باید دسترسی کاربر را بررسی کند.

## ارسال {#submitting}

**دکمه داخلی** (پیش‌فرض). آن را با `options.submit` تغییر دهید یا با `options.submit.component` جایگزین کنید:

```tsx
options: {
  submit: { component: <button type="submit" className="btn-primary">Send</button> }
}
```

**یک فیلد دکمه در اسکیما**:

```ts
options: { submit: { visible: false } },
fields: [
  /* … */
  { fieldId: "save", type: "button", text: "Save", buttonType: "submit" }
]
```

**دکمه‌ای بیرون از فرم**: هر دو را درون `FormRegistryProvider` قرار دهید و از `formId` فرم استفاده کنید:

```tsx
import { DynamicForm, FormRegistryProvider, useFormActions, useFormValues } from "react-forminate";

const SaveButton = () => {
  const { validateForm } = useFormActions("profile");
  const values = useFormValues("profile");
  return (
    <button
      type="button"
      onClick={async () => {
        if (await validateForm(profileSchema)) save(values);
      }}
    >
      Save
    </button>
  );
};

export const Page = () => (
  <FormRegistryProvider>
    <DynamicForm formData={{ ...profileSchema, options: { submit: { visible: false } } }} />
    <SaveButton />
  </FormRegistryProvider>
);
```

**غیرفعال کردن ارسال** تا برقرار شدن یک شرط (از نسخه 1.3.0):

```ts
options: {
  submit: { disabled: { not: { dependsOn: "terms", condition: "equals", value: "true" } } }
}
```

- تا وقتی برقرار است، Enter و `requestSubmit()` هم کاری نمی‌کنند: نه اعتبارسنجی و نه `onSubmit`.
- از `not` با `equals` استفاده کنید، نه `not_equals`: checkbox دست‌نخورده مقداری ندارد، پس `not_equals` نادرست است و دکمه از ابتدا فعال خواهد بود.
- فیلد `button` با `buttonType: "submit"` هم غیرفعال می‌شود و `onClick` آن اجرا نمی‌شود (از نسخه 1.3.1). `submit.component` خودتان به‌طور خودکار غیرفعال نمی‌شود.

**ارسال دوباره:** promise را از `onSubmit` برگردانید. تا تمام شدن آن، ارسال‌های بعدی نادیده گرفته می‌شوند؛ promiseی که هیچ‌وقت تمام نشود فرم را تا زمان بازنشانی قفل می‌کند.

**تغییرها هنگام بررسی** (از نسخه 1.4.0): اگر مقداری هنگام اجرای یک قانون ناهمگام تغییر کند، فرم دوباره بررسی می‌شود. `onSubmit` و `onClick` فیلد دکمهٔ ارسال، مقدارهای روی صفحه را با `isValid` خودشان می‌گیرند. پس یک قانون کند ممکن است برای یک ارسال بیش از یک بار اجرا شود. `resetForm` هنگام بررسی جلوی ارسال خود فرم را نمی‌گیرد: مقدارهای پیش از بازنشانی ارسال می‌شوند.

**هنگام ذخیره**، `submit.loadingText` را تنظیم کنید (از نسخه 1.3.0) و promise را از `onSubmit` برگردانید. دکمهٔ داخلی تا تمام شدن promise این متن را نشان می‌دهد و `aria-disabled` است:

```tsx
<DynamicForm
  formData={{ ...schema, options: { submit: { text: "Save", loadingText: "Saving…" } } }}
  onSubmit={async (values, isValid) => {
    if (isValid) await api.save(values);
  }}
/>
```

یا `isLoading` را بدهید تا خودتان دکمهٔ داخلی را غیرفعال کنید؛ `loadingText` یا "Submitting..." را نشان می‌دهد. `submit.component` خودتان به‌طور خودکار تغییری نمی‌کند.

```tsx
const [saving, setSaving] = useState(false);

<DynamicForm
  formData={formData}
  isLoading={saving}
  onSubmit={async (values, isValid) => {
    if (!isValid) return;
    setSaving(true);
    try { await api.save(values); } finally { setSaving(false); }
  }}
/>
```

## هوک‌ها {#hooks}

درون فرم (مثلاً در یک فیلد سفارشی) هوک‌ها را بدون `formId` فراخوانی کنید. در هر جای دیگر، برنامه یا صفحه را یک بار درون `FormRegistryProvider` قرار دهید و `formId` را بدهید.

| هوک | برمی‌گرداند |
|------|---------|
| `useFormValues(formId?)` | همه مقادیر |
| `useFormValue(fieldId, formId?)` | یک مقدار؛ فقط هنگام تغییر آن دوباره رندر می‌کند |
| `useFormErrors(formId?)` | همه خطاها، `Record<fieldId, string>` |
| `useFormError(fieldId, formId?)` | یک خطا، در حالت معتبر `""` |
| `useFormActions(formId?)` | actionها، پایین را ببینید |
| `useFormMeta(formId?)` | `{ formSchema, formOptions, touched, blurred, dynamicOptions, dynamicOptionsState }` (آخری از نسخه 1.3.0) |
| `useFormSchema`, `useFormOptions`, `useFormTouched`, `useFormBlurred`, `useFormDynamicOptions` | یک بخش از meta |
| `useFormFieldSchema(fieldId, formId?)` | اسکیمای فیلد با ویژگی‌های محاسباتیِ محاسبه‌شده |
| `useShouldShowField(fieldId, formId?)` | تا وقتی فیلد نمایان است `true` |
| `useFormTheme()` | تم فعلی |
| `useForm()` | هوک قدیمی همه‌کاره: مقادیر، خطاها، actionها، … |

**actionهای** `useFormActions`:

| Action | توضیحات |
|--------|-------------|
| `setValue(fieldId, value)` | مقداری را تنظیم می‌کند، گویی کاربر آن را تایپ کرده است |
| `validateField(fieldId, value)` | یک فیلد را اعتبارسنجی می‌کند |
| `validateForm(schema, fieldIds?)` | همه فیلدها، یا از نسخه 1.4.0 فقط فیلدهای فهرست (شناسهٔ فیلدهای ورودی، نه گروه‌ها) را اعتبارسنجی می‌کند و به خطای بقیه دست نمی‌زند؛ `Promise<boolean>` |
| `resetForm()` | بازگشت به مقادیر اولیه، پاک شدن خطاها و بارگذاری دوباره گزینه‌های وابسته |
| `setTouched(fieldId, bool)`, `setBlurred(fieldId, bool)` | وضعیت touched / blurred |
| `getFieldSchema(fieldId)` | اسکیمای یک فیلد با ویژگی‌های محاسباتیِ محاسبه‌شده |
| `shouldShowField(field)` | نمایان بودن یک اسکیمای فیلد |
| `fetchDynamicOptions(fieldId, values?, { page, limit }?)` | گزینه‌های یک فیلد را همین حالا بارگذاری می‌کند |

فرم پس از اولین رندر خود ثبت می‌شود: تا آن زمان `useFormActions(formId)` یک object خالی برمی‌گرداند. actionها را از event handlerها یا effectها فراخوانی کنید.

## استایل‌دهی {#styling}

یک روش را انتخاب کنید یا آن‌ها را ترکیب کنید:

| می‌خواهید | این کار را بکنید |
|----------|---------|
| ظاهر پیش‌فرض با رنگ‌های خودتان | `react-forminate/styles.css` را import کنید و متغیرهای CSS با پیشوند `--rf-*` را مقداردهی کنید |
| Tailwind، Bootstrap، CSS Modules یا CSS خودتان | تمی با `unstyled: true` و `classNames` |
| ظاهر پیش‌فرض، تنظیم‌شده با Tailwind v4 | `react-forminate/layered.css` را import کنید و در تم کلاس بدهید |
| shadcn/ui، MUI یا کامپوننت‌های دیگر | `theme.components` |
| یک فیلد | `className`، `containerClassName`، `classNames` روی آن فیلد |

### توکن‌های طراحی {#design-tokens}

```css
:root {
  --rf-primary: #7c3aed;
  --rf-primary-hover: #6d28d9;
  --rf-radius: 10px;
}
```

توکن‌ها: `--rf-primary`، `--rf-primary-hover`، `--rf-on-primary`، `--rf-text`، `--rf-text-muted`، `--rf-background`، `--rf-background-muted`، `--rf-border`، `--rf-border-strong`، `--rf-selected`، `--rf-tag`، `--rf-ring`، `--rf-error`، `--rf-error-ring`، `--rf-radius`، `--rf-height`، `--rf-padding`، `--rf-font`، `--rf-font-size`، `--rf-select-arrow`.

### تم {#theme}

```tsx
import { DynamicForm, FormThemeProvider, type FormTheme } from "react-forminate";
import { twMerge } from "tailwind-merge";

const theme: FormTheme = {
  unstyled: true,              // No default classes: no stylesheet needed
  mergeClassNames: twMerge,    // Optional: later classes win
  classNames: {
    fields: "grid gap-4 sm:grid-cols-2",
    container: "flex flex-col gap-1",
    label: "text-sm font-medium text-slate-700",
    required: "ml-0.5 text-rose-500",
    input: "rounded-lg border border-slate-300 px-3 py-2 text-sm",
    inputError: "border-rose-400",
    error: "min-h-4 text-xs text-rose-600",
    errorPlaceholder: "min-h-4",
    submit: "rounded-lg bg-indigo-600 px-4 py-2 text-white"
  },
  fields: {
    textarea: { container: "flex flex-col gap-1 sm:col-span-2" }
  }
};

export const App = () => (
  <FormThemeProvider theme={theme}>
    <DynamicForm formData={formData} />
  </FormThemeProvider>
);
```

| کلید تم | توضیحات |
|-----------|-------------|
| `classNames` | کلاس‌های هر بخش، برای همه انواع فیلد |
| `fields` | کلاس‌های هر بخش برای یک نوع فیلد، مثلاً `fields.select.input`. برای آن بخش **به‌جای** `classNames` استفاده می‌شود |
| `unstyled` | همه کلاس‌های پیش‌فرض را کنار می‌گذارد |
| `mergeClassNames` | `(...classNames) => string`، مثلاً `twMerge`. پیش‌فرض: پیوستن با فاصله |
| `components` | کامپوننت‌های شما برای `input`، `textarea`، `select`، `checkbox`، `radio`، `button` |

- `FormThemeProvider` همه فرم‌های زیرمجموعه خود را استایل‌دهی می‌کند؛ `options.theme` یک فرم را استایل‌دهی می‌کند و بخش به بخش بر Provider اولویت دارد. `fields[type]` هر کجا که نوشته شوند بر `classNames` غلبه می‌کند.
- `className`، `containerClassName` و `classNames` خود فیلد به کلاس‌های تم اضافه می‌شوند.
- `submit` در صورت نبود از کلاس‌های `button` استفاده می‌کند.
- `inputError` تا وقتی فیلد خطا دارد به `input` اضافه می‌شود. `errorPlaceholder` تا وقتی خطایی نیست جای آن را می‌گیرد؛ ارتفاع خطا را به آن بدهید تا فرم نپرد.
- Tailwind فقط کلاس‌هایی را تولید می‌کند که در کد منبع شما پیدا کند. کلاس‌هایی که در یک اسکیمای JSON از سرور می‌رسند به safelist نیاز دارند (`@source inline(...)` در Tailwind v4).

### بخش‌های یک فرم {#parts-of-a-form}

| متعلق به | بخش‌ها |
|------------|-------|
| فرم | `form`, `fields`, `submitContainer`, `submit` |
| همه فیلدها | `container`, `label`, `required`, `description`, `error`, `errorPlaceholder` |
| متن، عدد، تاریخ، فایل، select، textarea، multiSelect | `input`, `inputError` |
| Checkbox و radio | `options`, `option`, `optionInput`, `optionLabel` |
| دکمه | `button` |
| Group | `group`, `legend` |
| multiSelect | `tag`, `tagRemove`, `clearAll`, `chevron`, `placeholder`, `dropdown`, `search`, `searchInput`, `dropdownOption` |
| gridview | `grid`, `gridItem`, `gridImage`, `gridLabel`, `gridPrice`, `pagination`, `pageButton` |
| file | `filePreview`, `fileRemove`، از نسخه 1.6.0 `uploadIcon` |
| فیلدهای دارای `dynamicOptions` | `optionsStatus`, `optionsRetry` (یک `button` ساده، بدون کلاس‌های `button`) |
| فیلدهای دارای action در `events` (از نسخه 1.6.0) | `eventMessage`، با `data-tone` برابر `info`، `success`، `error` یا `loading` |
| multiStep (از نسخه 1.4.0) | `stepProgress` (خط بالا)، `stepNav` (ردیف دکمه‌ها). «Next» از `submit` و «Back» از `button` استفاده می‌کند. از نسخه 1.5.0 `stepLocked` (متن `lockedText`) |
| stepper (از نسخه 1.5.0) | `stepper`, `stepperList`, `stepperItem`, `stepperButton`, `stepperMarker`, `stepperLabel` |

اسکلتون‌هایی که هنگام بارگذاری جای فیلدها را می‌گیرند کلاس `.rf-skeleton` دارند (پیش از 1.3.0: `.react-loading-skeleton`).

### Tailwind v4 روی ظاهر پیش‌فرض {#tailwind-v4-on-top-of-the-default-look}

```css
@layer theme, base, react-forminate, components, utilities;
@import "tailwindcss";
@import "react-forminate/layered.css";   /* instead of styles.css, not together */
@import "react-forminate/extras-layered.css";   /* only with a stepper field */
```

```ts
const theme = { classNames: { input: "rounded-full px-5" } };   // no unstyled here
```

### کامپوننت‌های خودتان {#your-own-components}

هر کامپوننت ویژگی‌های elementی را که جایگزینش شده دریافت می‌کند (`className`، `value`، `onChange`، `aria-*`، …):

```tsx
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const theme: FormTheme = { unstyled: true, components: { input: Input, button: Button } };
```

| کامپوننت | برای چه چیزی رندر می‌شود |
|-----------|--------------|
| `input` | فیلدهای text، email، number، password، date و file |
| `textarea` | textarea |
| `select` | select؛ گزینه‌ها به‌صورت `children` می‌رسند |
| `checkbox`, `radio` | هر گزینه از یک فیلد checkbox یا radio |
| `button` | فیلدهای button و دکمه ارسال داخلی |

کامپوننتی که به‌جای رویداد مقدار گزارش می‌دهد، به یک wrapper نیاز دارد که `onChange` را با یک object شبیه رویداد فراخوانی کند:

```tsx
checkbox: ({ checked, onChange, value, type, ...props }) => (
  <Checkbox
    {...props}
    checked={checked}
    onCheckedChange={(next) => onChange({ target: { checked: next === true, value } })}
  />
)
```

برای کامپوننتی که ساختار خودش را دارد (مثلاً select در Radix یا MUI)، نوع فیلد را با `registerField` جایگزین کنید (بخش فیلدهای سفارشی را ببینید).

### data attributeها {#data-attributes}

wrapper هر فیلد `data-field="<type>"` دارد و تا وقتی خطا دارد `data-invalid`. یک multiSelect ویژگی `data-open` و گزینه‌هایش `data-focused` دارند؛ دکمه `data-variant` و `data-size` دارد.

```css
[data-invalid] label { color: #e11d48; }
```

## فیلدهای سفارشی {#custom-fields}

یک کامپوننت را با یک نام ثبت کنید و آن نام را به‌عنوان `type` به کار ببرید. برچسب، توضیحات، خطا، نمایان بودن و اعتبارسنجی برای شما مدیریت می‌شوند.

```tsx
import { registerField, useClassNames, useField } from "react-forminate";

const RatingField = (props) => {
  const { fieldId, fieldValue, setValue } = useField(props);
  const cn = useClassNames(props);

  return (
    <div id={fieldId} role="radiogroup" className={cn("options")}>
      {[1, 2, 3, 4, 5].map((stars) => (
        <button
          key={stars}
          type="button"
          role="radio"
          aria-checked={fieldValue === stars}
          aria-label={`${stars} stars`}
          className={cn("option")}
          onClick={() => setValue(fieldId, stars)}
        >
          {stars <= Number(fieldValue) ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
};

registerField("rating", RatingField);   // once, at module level, before the form renders

// In a schema
{ fieldId: "service", type: "rating", label: "How was our service?", required: true }
```

- `registerField(type, Component)` با یک نام داخلی (مثلاً `"select"`) آن نوع را در همه فرم‌ها جایگزین می‌کند. `unregisterField(type)` ثبت را حذف می‌کند.
- به element اصلی `id={fieldId}` بدهید تا برچسب و `scrollOnErrorValidation` آن را پیدا کنند، و به دکمه‌ها `type="button"`.
- ویژگی‌های سفارشی اسکیمای خود را از `props` بخوانید (مثلاً `props.max`) یا آن‌ها را در `meta` قرار دهید.
- `select`، `multiSelect`، `radio` یا `checkbox` جایگزین‌شده گزینه‌های بارگذاری‌شده را در `useField(props).dynamicOptions[fieldId]` دریافت می‌کند. وضعیت آن‌ها برایتان نمایش داده نمی‌شود؛ `dynamicOptionsState` را ببینید.

`useField(props)` این‌ها را برمی‌گرداند:

| کلید | توضیحات |
|-----|-------------|
| `fieldId`, `fieldValue` | شناسه و مقدار فعلی |
| `setValue(fieldId, value)` | تغییر یک مقدار |
| `validateField(fieldId, value)` | اعتبارسنجی |
| `fieldErrors` | خطای این فیلد، یا خالی |
| `eventHandlers.htmlHandlers` | `onChange`، `onBlur`، `onFocus` و … برای spread کردن روی یک کنترل بومی |
| `fieldParams` | ویژگی‌های آماده برای یک کنترل بومی |
| `isDisable`, `isTouched`, `hasBeenFocused` | وضعیت |
| `values`, `errors`, `dynamicOptions` | کل فرم (خواندن آن‌ها با هر تغییر دوباره رندر می‌کند) |
| `processedProps`, `formSchema` | اسکیمای فیلد و فرم |

`useClassNames(props)` تابع `cn(part, defaultClass?, ownClass?, hasError?)` را برمی‌گرداند: کلاس‌های یک بخش، با پیروی از تم. تم می‌تواند نوع شما را با نامش استایل‌دهی کند: `fields: { rating: { option: "text-amber-400" } }`.

## TypeScript {#typescript}

همه چیز دارای نوع است. مفیدترین نوع‌ها:

مثال‌های این صفحه برای کوتاهی بدون type نوشته شده‌اند. با `strict` پارامترهای callback را تایپ کنید، مثلاً `(response: any)`، و مقدارهایی را که با آن‌ها اندیس می‌گیرید یا محاسبه می‌کنید cast کنید، مثلاً `values.brand as string`.

```ts
import type {
  FormDataCollectionType,   // A schema
  FormFieldType,            // Any field
  Condition,                // For visibility, disabled, required and submit.disabled
  FormOptions,
  FormTheme,
  FieldValidationRule,      // A rule in a schema; ValidationRule is what your own strategy gets
  EventActions,             // Since 1.6.0: data in events
  OnRequestType,            // Since 1.6.0: the onRequest prop
  FieldIcon                 // Since 1.6.0: an icon in icons
} from "react-forminate";
```

نوع‌های فیلد مانند `TextFieldType`، `SelectFieldType`، `CheckboxFieldType`، `InputFileType`، `ContainerFieldType` و `GroupFieldType` هم export می‌شوند. اسکیمایی با نوع `FormDataCollectionType` بررسی می‌شود و تکمیل خودکار دارد.

از نسخه 1.3.0، `className`، `labelClassName`، `description` و `validation` محاسباتی به cast نیاز ندارند. برای کدی که اسکیما را می‌خواند: پیش از خواندن `visibility` وجود `"dependsOn" in visibility` را بررسی کنید و از `FormFieldType` استفاده کنید که دیگر قابل انتساب به `BaseField` نیست. از نسخه 1.6.0، یک حد در `validation` می‌تواند متن باشد و یک handler در `events` می‌تواند داده باشد: پیش از فراخوانی `typeof handler === "function"` را بررسی کنید. به JSON ذخیره‌شده نوع `FormDataCollectionType` ندهید؛ `parseSchema` همین نوع را برمی‌گرداند.

## Next.js و SSR {#nextjs-and-ssr}

- پکیج `"use client"` را دارد، پس در App Router کار می‌کند.
- فیلدهای متنی، date، select، radio، checkbox و textarea در bundle اصلی‌اند و روی سرور رندر می‌شوند.
- `group`، `container`، `multiSelect`، `file`، `gridview`، `content`، `button` و `spacer` در مرورگر بارگذاری می‌شوند. تا زمان بارگذاری (و همچنین در حین hydration) اسکلتون نشان می‌دهند.
- فایل استایل را در `app/layout.tsx` (در App Router) یا `pages/_app.tsx` (در Pages Router) import کنید.
- روی سرور هم اعتبارسنجی کنید: درخواست‌ها می‌توانند بدون فرم ارسال شوند.
- `parseSchema`، `stringifySchema` و `validateSchema` فقط در client component اجرا می‌شوند، نه در server component، route handler یا server action.

```tsx title="app/contact/ContactForm.tsx"
"use client";

import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "contact",
  fields: [
    { fieldId: "email", type: "email", label: "Email", required: true, validation: [{ type: "email" }] },
    { fieldId: "message", type: "textarea", label: "Message", required: true }
  ]
};

export const ContactForm = () => (
  <DynamicForm
    formData={formData}
    onSubmit={async (values, isValid) => {
      if (!isValid) return;
      await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) });
    }}
  />
);
```

## دستورالعمل‌های آماده {#recipes}

### فرم ثبت‌نام با تأیید رمز عبور {#sign-up-form-with-password-confirmation}

```tsx
const signUp: FormDataCollectionType = {
  formId: "sign-up",
  options: { layout: { layoutType: "grid" }, submit: { text: "Create account" } },
  fields: [
    { fieldId: "firstName", type: "text", label: "First name", required: true, gridColumn: 6 },
    { fieldId: "lastName", type: "text", label: "Last name", required: true, gridColumn: 6 },
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
      autoComplete: "email",
      validation: [{ type: "email", message: "Enter a valid email" }]
    },
    {
      fieldId: "password",
      type: "password",
      label: "Password",
      required: true,
      gridColumn: 6,
      autoComplete: "new-password",
      validation: [{ type: "password" }]
    },
    {
      fieldId: "confirm",
      type: "password",
      label: "Repeat password",
      required: true,
      gridColumn: 6,
      validation: [{ type: "equalTo", equalTo: "{{password}}", message: "Passwords don't match" }]
    },
    {
      fieldId: "terms",
      type: "checkbox",
      label: "I accept the terms",
      required: true,
      requiredMessage: "Please accept the terms"
    }
  ]
};
```

### پرسش‌های شرطی {#conditional-questions}

```ts
fields: [
  { fieldId: "employed", type: "radio", label: "Are you employed?", options: ["yes", "no"], layout: "inline" },
  {
    fieldId: "company",
    type: "text",
    label: "Company",
    required: true,
    visibility: { dependsOn: "employed", condition: "equals", value: "yes" }
  },
  {
    fieldId: "since",
    type: "date",
    label: "Employed since",
    visibility: { dependsOn: "employed", condition: "equals", value: "yes" },
    validation: [{ maxDate: "2026-12-31" }]
  },
  {
    fieldId: "reason",
    type: "textarea",
    label: "What are you looking for?",
    visibility: ({ values }) => values.employed === "no"
  }
]
```

### کشور و شهر از یک API {#country-and-city-from-an-api}

```ts
fields: [
  {
    fieldId: "country",
    type: "select",
    label: "Country",
    required: true,
    dynamicOptions: {
      endpoint: "https://api.example.com/countries",
      fetchOnInit: true,
      transformResponse: (list) => list.map((c) => ({ value: c.code, label: c.name }))
    }
  },
  {
    fieldId: "city",
    type: "select",
    label: "City",
    required: true,
    disabled: ({ values }) => !values.country,
    dynamicOptions: {
      endpoint: "https://api.example.com/countries/{{country}}/cities",
      dependsOn: "country",
      transformResponse: (list) => list.map((c) => ({ value: c.id, label: c.name }))
    }
  }
]
```

### گزینه‌های وابسته به فیلد دیگر، بدون API {#options-that-depend-on-another-field-without-an-api}

```ts
const models = { audi: ["A3", "A4", "Q5"], bmw: ["X1", "X3", "M3"] };

fields: [
  { fieldId: "brand", type: "select", label: "Brand", options: [{ value: "audi", label: "Audi" }, { value: "bmw", label: "BMW" }] },
  { fieldId: "model", type: "select", label: "Model", options: ({ values }) => models[values.brand] ?? [] }
]
```

### بخش‌بندی با group و container {#sections-with-group-and-container}

```ts
fields: [
  {
    fieldId: "personal",
    type: "group",
    label: "Personal details",
    fields: [
      {
        fieldId: "name-row",
        type: "container",
        columns: 2,
        fields: [
          { fieldId: "first", type: "text", label: "First name", required: true },
          { fieldId: "last", type: "text", label: "Last name", required: true }
        ]
      },
      { fieldId: "birthday", type: "date", label: "Birthday" }
    ]
  },
  {
    fieldId: "shipping",
    type: "group",
    label: "Shipping address",
    visibility: ({ values }) => values.delivery === "ship",
    fields: [
      { fieldId: "street", type: "text", label: "Street", required: true },
      { fieldId: "zip", type: "text", label: "ZIP", required: true, validation: [{ pattern: "^\\d{5}$", message: "5 digits" }] }
    ]
  }
]
```

### اسکیما از بک‌اند شما {#a-schema-from-your-backend}

اسکیمای بدون تابع JSON ساده است، بنابراین می‌توان آن را در پایگاه داده یا CMS ذخیره کرد و از طریق API فرستاد. برای اسکیمای دارای تابع، بخش «تابع‌ها در JSON» در پایین را ببینید:

```json
{
  "formId": "feedback",
  "fields": [
    { "fieldId": "rating", "type": "radio", "label": "Rating", "options": ["1", "2", "3", "4", "5"], "layout": "inline", "required": true },
    { "fieldId": "comment", "type": "textarea", "label": "Comment", "validation": [{ "maxLength": 500 }] },
    { "fieldId": "contactMe", "type": "checkbox", "label": "You may contact me" },
    {
      "fieldId": "email",
      "type": "email",
      "label": "Email",
      "visibility": { "dependsOn": "contactMe", "condition": "equals", "value": "true" },
      "required": true,
      "validation": [{ "type": "email" }]
    }
  ]
}
```

```tsx
const FeedbackForm = ({ schema }: { schema: FormDataCollectionType }) => (
  <DynamicForm formData={schema} onSubmit={(values, isValid) => isValid && send(values)} />
);
```

### تابع‌ها در JSON {#functions-in-json}

از نسخه 1.6.0. ‏`stringifySchema` اسکیما را با تابع‌هایش ذخیره می‌کند و `parseSchema` از JSON یک اسکیما برای `DynamicForm` می‌سازد. متن تابع هرگز به‌صورت JavaScript اجرا نمی‌شود: پکیج خودش نتیجه را حساب می‌کند، حتی با Content Security Policy سخت‌گیرانه.

```tsx
import { parseSchema, stringifySchema, validateSchema } from "react-forminate";

const host = { isNameFree, HelpLink };               // what the JSON may use of your app

const json = stringifySchema(schema, { host });      // save; throws and names what can't be stored
const issues = validateSchema(JSON.parse(json), { parseSchema, hostNames: Object.keys(host) });

const StoredForm = ({ json }: { json: string }) => {
  const formData = useMemo(() => parseSchema(json, { host }), [json]);
  return <DynamicForm formData={formData} />;
};
```

```json
{
  "fieldId": "name",
  "type": "text",
  "label": { "$fn": "({ values }) => (values.title || 'Your') + ' name'" },
  "validation": [
    { "custom": { "$fn": "(value, args) => value.length >= args.min", "args": { "min": 3 } }, "message": "Too short" },
    { "custom": { "$host": "isNameFree" }, "message": "This name is taken" }
  ]
}
```

- **`$fn` کار می‌کند در** ویژگی‌های محاسباتی، `custom`، `equalTo`، `notEqualTo`، `transformResponse`، `options.submit.disabled` و `run` در action یک رویداد. `args` پس از آرگومان اول می‌آید.
- **می‌تواند استفاده کند از** آرگومان‌هایش، `const`، `let`، `if`، `switch`، حلقه‌ها، destructuring، spread، template string، `?.`، `??`، عملگرهای معمول، متدهای متن، عدد، فهرست و تاریخ، `Math`، `new Date()`، `Object.keys/values/entries/fromEntries/assign` و عبارت منظم.
- **نمی‌تواند استفاده کند از** هیچ چیز بیرون از خودش، `fetch`، `window`، `async`، `throw`، `try`، `class`، `this`، `instanceof`، `delete`، عملگرهای بیتی، `JSON`، `Intl`، `Map`، `Set`، JSX، look-behind و گروه‌های نام‌دار. `pattern` دارای flag ذخیره نمی‌شود.
- **`$host` نام** چیزی در برنامهٔ شماست: تابع‌های async، ‏`onClick`، handlerهای `events`، کامپوننت برای `as`، `icons` یا `errorComponent`. برای درخواست، بهتر است از action در `events` استفاده کنید. تابعی در `host` ممکن است به‌محض نمایش فرم اجرا شود.
- تابع ذخیره‌شده هرگز مقدار فیلد `password` را نمی‌گیرد. با `equalTo: "{{password}}"` مقایسه کنید.
- قانونی که شکست بخورد، یا تابعش parse نشده باشد، فیلد را نامعتبر می‌کند. کار هر تابع محدودیت دارد.
- `validateSchema` شیء parse‌شده را می‌گیرد. بدون گزینهٔ `parseSchema` متن تابع‌ها را بررسی نمی‌کند.
- `parseSchema` فقط برای متنی که JSON نیست خطا پرتاب می‌کند؛ بقیهٔ مشکل‌ها به کنسول یا به `onProblem(path, problem)` می‌روند.
- `parseSchema` حدود 16 KB (gzip) به برنامه‌ای که از آن استفاده کند اضافه می‌کند.

### اسکیما از منابع نامطمئن {#schemas-from-untrusted-sources}

اسکیمایی را که از سرور، کاربر یا مدل زبانی می‌آید، پیش از رندر بررسی کنید (از نسخه 1.2.0):

```tsx
const errors = validateSchema(schema).filter((issue) => issue.severity === "error");
// [{ severity: "error", path: "fields[2].type", message: "Unknown field type …" }]

if (!errors.length)
  return (
    <DynamicForm
      formData={schema}
      allowedOrigins={["https://api.example.com"]}
      allowedEndpoints={["https://api.example.com/forms/"]}   // since 1.6.0, for requests in events
    />
  );
```

- `validateSchema(schema, { customTypes })` فهرستی به شکل `{ severity: "error" | "warning", path, message }[]` برمی‌گرداند و هرگز خطا پرتاب نمی‌کند. شناسه‌های تکراری یا جاافتاده، نوع‌ها و قانون‌های ناشناخته، الگوهای نامعتبر، شرط‌های معیوب، ارجاع به فیلدهای ناموجود، غلط املایی در ویژگی‌ها، تگ‌های غیرمجاز، endpointهایی که به بیرون از سایت شما می‌روند، و `multiStep` بدون مرحله، با مرحله‌ای که `group` یا `container` نیست، یا `multiStep` دوم در فرم را پیدا می‌کند. از نسخه 1.5.0 `initialStep` ناشناخته، قفل‌هایی که معیوب‌اند، به‌اشتباه از ابتدا بازند یا به مرحلهٔ خودشان وابسته‌اند، و `stepper` بدون مرحله یا با مقدار ناشناخته را هم پیدا می‌کند. از نسخه 1.6.0 actionهای ناشناخته، درخواست‌هایی که رد می‌شوند، حدهایی که نه عددند و نه تاریخ، قانون‌هایی که با نوع فیلد جور نیستند و قانون‌هایی با بیش از یک نوع بررسی را هم پیدا می‌کند.
- گزینه‌های دیگر از نسخه 1.6.0: ‏`parseSchema` متن تابع‌های ذخیره‌شده را بررسی می‌کند، `hostNames` نام‌های `$host` را و `allowedEndpoints` آدرس درخواست‌های رویدادها را.
- `customTypes` نام نوع فیلدها و قانون‌های اعتبارسنجی خودتان است که در محل بررسی ثبت نشده‌اند.
- در Node و بدون DOM اجرا می‌شود (باید `react` نصب باشد) و تا وقتی آن را import نکنید، چیزی به باندل اضافه نمی‌کند.
- فهرست خالی یعنی مشکلی پیدا نشده است، نه اینکه اسکیما امن است.
- در اسکیما نادیده گرفته می‌شوند: `dangerouslySetInnerHTML`، `is`، `srcDoc`، `formAction` و موارد مشابه، handlerهایی که به‌صورت متن نوشته شده‌اند، ویژگی‌های ناشناخته روی تگ‌های چیدمان، و نام تگ‌ها در `options.theme.components` (آنجا کامپوننت بدهید، یا نام تگ را در `FormThemeProvider` بنویسید).
- هر گزینهٔ فیلد `radio` این‌ها را می‌گیرد: `value`، `label`، `id`، `title`، `style`، `disabled`، `tabIndex`، `data-*` و `aria-*`؛ بقیه نادیده گرفته می‌شوند.
- هر گزینهٔ فیلد `checkbox` این‌ها را می‌گیرد: `value`، `label` و `disabled`.
- **محافظت نمی‌شود:** فرمی که چیزی می‌پرسد که نباید (فیلد `text` با برچسب «رمز عبور» یک فیلد `password` نیست)، رمز عبوری که یک شرط `visibility` با آن تعیین می‌کند درخواستی فرستاده شود یا نه (`allowedOrigins` را تنظیم کنید)، درخواست `dynamicOptions` به origin خودتان، آنچه یک رویداد به آدرسی در `allowedEndpoints` می‌فرستد (حتی بدون کلیک)، ریدایرکت از سوی سرور مجاز وقتی فقط `allowedOrigins` تنظیم شده، تابع‌های ذخیره‌شده‌ای که صفحه را کند می‌کنند، هر چه به‌عنوان `host` می‌دهید، `customProvider`ی که خودش درخواست می‌فرستد، `styles` و `className` که صفحه را بپوشانند یا تصویر بارگذاری کنند، تصویرهای SVG که تب را قفل می‌کنند (به‌صورت `data:` هم)، الگوهای کند، ویژگی `form` که با آن یک فیلد می‌تواند جزئی از فرم دیگری در صفحه شود و یک دکمه آن را ارسال کند، و ویژگی‌هایی مانند `href` که کامپوننت‌های خودتان بدون بررسی به کار می‌برند. مقدارهای خراب دیگر هنوز ممکن است خطا پرتاب کنند: یک error boundary دور فرم بگذارید.

### پر کردن و بازنشانی فرم از بیرون {#fill-and-reset-a-form-from-outside}

```tsx
const Toolbar = () => {
  const { setValue, resetForm } = useFormActions("profile");
  return (
    <>
      <button type="button" onClick={() => { setValue("first", "Ada"); setValue("last", "Lovelace"); }}>Fill</button>
      <button type="button" onClick={() => resetForm()}>Reset</button>
    </>
  );
};

// Both inside <FormRegistryProvider> … </FormRegistryProvider>
```

### مقادیر اولیه {#initial-values}

```ts
{ fieldId: "country", type: "select", options: ["de", "fr"], _defaultValue: "de" }
{ fieldId: "tags", type: "multiSelect", options: ["a", "b", "c"], _defaultValue: ["a"] }
```

## محدودیت‌های شناخته‌شده {#known-limits}

به‌جای اینکه انتظار رفتار دیگری داشته باشید، این‌ها را دور بزنید:

- `onSubmit` وقتی فرم نامعتبر است هم اجرا می‌شود: `isValid` را بررسی کنید.
- مقادیر فیلدهای پنهان هم ارسال می‌شوند: در صورت نیاز خودتان آن‌ها را حذف کنید.
- درخواست‌های `dynamicOptions` همیشه پارامترهای query به نام `page` و `limit` دارند و بدنه ندارند.
- `dynamicOptions.pagination.metadataPath` استفاده نمی‌شود.
- درست پس از تغییر یک فیلد والد، فیلد وابسته `dynamicOptions` تا بارگذاری گزینه‌های جدید هنوز انتخاب قدیمی را نگه می‌دارد. ارسال در آن لحظه همان را می‌فرستد، مگر اینکه `debounce` را تنظیم کرده باشید. مقادیر وابسته را روی سرور بررسی کنید.
- درخواست‌ها محدودیت زمانی ندارند. با `debounce`، درخواستی که هیچ‌وقت تمام نشود جلوی ارسال را می‌گیرد.
- همه قانون‌ها به‌جز `required`، `email`، `pattern` و `custom` وقتی اولین بار لازم شوند دانلود می‌شوند (از نسخه 1.6.0 طول، عدد، تاریخ، آرایه و `equalTo` هم): در تست‌ها منتظر خطا بمانید (`findByText`). استراتژی خودتان باید قانون داخلی‌ای را که فراخوانی می‌کند `await` کند.
- `{ type: "url" }` آدرس‌های نسبی را می‌پذیرد، مگر اینکه `requireAbsolute: true` یا `allowRelative: false` را تنظیم کنید.
- `file`: `uploadUrl`، `uploadHeaders`، `uploadMethod`، `presignedUrlFn`، `renameFile` و `storeLocally` منسوخ شده‌اند و کاری نمی‌کنند. `storageFormat: "remoteUrl"` هم چیزی آپلود نمی‌کند: مقدار فیلد همان `File` انتخاب‌شده است (پیش از 1.2.1 یک URL ساختگی بود). در عوض آپلود را در `onSubmit` خودتان انجام دهید.
- `select` مقدار خود را به‌صورت متن ذخیره می‌کند، حتی برای گزینه‌هایی با مقدار عددی.
- `select` و `multiSelect` به `disabled` روی یک گزینه توجه نمی‌کنند.
- یک `multiStep` در هر فرم، بدون مرحله درون مرحله؛ و کد نمی‌تواند مرحله‌ای را باز کند.
- اگر `customProvider` شما `validateForm` را در بر می‌گیرد، باید آرگومان دوم آن را هم بدهد. وگرنه «Next» در فرم `multiStep` کل فرم را بررسی می‌کند.
- متن‌های داخلی ("Submit"، "Next"، "Back"، "Step 1 of 3"، "Select an option"، "Clear all"، متن‌های `dynamicOptions`، متن "The request failed. Please try again." در رویدادها، پیام‌های پیش‌فرض اعتبارسنجی) انگلیسی‌اند. برای زبان‌های دیگر `requiredMessage`، `message` قانون‌ها، `placeholder`، `submit.text`، `submit.loadingText`، `options.dynamicOptionsStatus`، یک `onError` با `message` برای هر درخواست، و در `multiStep` متن‌های `nextText`، `backText`، `progressText` و `lockedText` و در `stepper` متن‌های `ariaLabel`، `doneText`، `errorText` و `lockedText` را تنظیم کنید.
- ویژگی‌های محاسباتی نمی‌توانند async باشند.

## پیوندها {#links}

- مستندات: https://react-forminate.netlify.app/docs/intro
- راهنمای استایل‌دهی: https://react-forminate.netlify.app/docs/customization/custom-themes-styling
- فرم‌های چندمرحله‌ای: https://react-forminate.netlify.app/docs/advanced-features/multi-step-forms
- نوار مراحل: https://react-forminate.netlify.app/docs/advanced-features/stepper
- تابع‌های ذخیره‌شده: https://react-forminate.netlify.app/docs/form-schema/stored-functions
- درخواست هنگام رویدادها: https://react-forminate.netlify.app/docs/advanced-features/event-requests
- npm: https://www.npmjs.com/package/react-forminate
- کد منبع و issueها: https://github.com/panahi-projects/react-forminate
- مثال‌های زنده، هر کدام با کدش: https://react-forminate.netlify.app/fa/examples
- مثال‌ها (playground): https://github.com/panahi-projects/react-forminate/tree/main/playground
- تغییرات نسخه‌ها و نکته‌های پیش از ارتقا: https://react-forminate.netlify.app/fa/changelog (کامل، به انگلیسی: https://github.com/panahi-projects/react-forminate/blob/main/CHANGELOG.md)

این صفحه react-forminate 1.6.0 را توصیف می‌کند.
