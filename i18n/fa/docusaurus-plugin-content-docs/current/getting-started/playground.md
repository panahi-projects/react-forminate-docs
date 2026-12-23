---
description: "React Forminate را در مرورگر امتحان کنید: محیط آزمایشی CodeSandbox را باز کنید، اسکیمای نمونه را تغییر دهید یا آن را روی سیستم خود راه بیندازید."
sidebar_position: 3
---

# محیط آزمایشی / دموی زنده

می‌خواهید **React Forminate** را در عمل ببینید؟ وارد محیط آزمایشی تعاملی شوید و اسکیمای فرم، قوانین اعتبارسنجی و چیدمان‌ها را به‌صورت بی‌درنگ امتحان کنید.

---

### 🚀 زنده امتحان کنید {#-try-it-live}

[🔗 باز کردن محیط آزمایشی در CodeSandbox](https://codesandbox.io/s/github/panahi-projects/react-forminate--nextjs-demo/main?file=/app/page.tsx&runonclick=1) <!-- Replace this with your actual demo URL -->

> در محیط آزمایشی می‌توانید اسکیمای `formData` را ویرایش کنید و به‌روز شدن فرم را بلافاصله ببینید. راهی عالی برای آزمودن فیلدها، اعتبارسنجی، چیدمان‌ها و کامپوننت‌های سفارشی است.

---

### 🧑‍💻 اسکیمای نمونه {#-sample-schema}

نمونه‌ای از چیزی که می‌توانید با آن کار کنید:

```ts
const formData = {
  title: "Demo Form",
  formId: "demoForm",
  fields: [
    {
      fieldId: "username",
      label: "Username",
      type: "text",
      required: true,
      placeholder: "Enter your username",
    },
    {
      fieldId: "subscribe",
      label: "Subscribe to newsletter",
      type: "checkbox",
    },
    {
      fieldId: "birthdate",
      label: "Birthdate",
      type: "date",
    },
  ],
};
```

### 💻 راه‌اندازی محیط آزمایشی محلی {#-set-up-a-local-playground}

اگر ترجیح می‌دهید به‌صورت محلی کار کنید، این مراحل را دنبال کنید:

1. با Vite یا Create React App یک پروژهٔ React جدید بسازید.
2. کتابخانه را نصب کنید:

   ```bash
   npm install react-forminate
   ```

3. محتوای App.tsx را با یک نمونهٔ سادهٔ DynamicForm جایگزین کنید.
4. برنامه را اجرا کنید و اسکیماهای مختلف فرم را امتحان کنید!

### 📚 ایده می‌خواهید؟ {#-want-ideas}

بخش فیلدهای داخلی را ببینید تا بدانید چه فیلدهایی به‌صورت آماده در دسترس‌اند و چطور در محیط آزمایشی از آن‌ها استفاده کنید.

**فرم‌سازی خوش بگذرد! 🎉**
