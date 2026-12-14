---
sidebar_position: 3
---

# Advanced Usage

The `GridViewField` in `react-forminate` supports dynamic API-driven data loading with flexible pagination strategies. This document covers how to configure various real-world scenarios using the `dynamicOptions.pagination` object.

---

### 🧩 Customization & Styling

- Use className, itemsClassName, containerClassName to apply Tailwind or CSS classes.
- Use styles, itemsStyles, containerStyles to pass inline styles.
- Apply hover effects using itemsClassName:

```ts
itemsClassName: "hover:shadow-lg transition-all";
```

### 🧠 Dynamic Dependencies

Use placeholders in the endpoint that map to form values:

```ts
dynamicOptions: {
  endpoint: "https://api.example.com/products?category={{categoryId}}&brand={{brandId}}"
}
```

The placeholders are filled in when the GridView fetches: on mount and when the user changes the page. In 1.1.0-beta.15, `dependsOn` doesn't make a GridView re-fetch.

### 🔁 Response Transformation

Transform raw API responses into `label/value` format:

```ts
transformResponse: (res) =>
  res.map((item) => ({
    label: item.name,
    value: item.code,
    image: item.imageUrl,
  }));
```

Use `resultPath` to drill into nested data:

```ts
resultPath: "data.items";
```

### 🧭 Event Handling

In 1.1.0-beta.15 the GridView doesn't call the `onCustom*` event handlers of `BaseField`.

### ✅ Validation

Use `required` and the standard validation array:

```ts
required: true,
validation: [
  { custom: (val) => typeof val === "number" && val > 0 },
];
```

### 💬 Tips

- Each item can have `label`, `value`, `image` and `price`. Other properties are ignored.

### 📎 Integration Checklist

- ✅ Use type: `"gridview"` in your schema
- ✅ Provide `dynamicOptions` to fetch and transform data
- ✅ Customize using styles or classes
- ✅ Handle pagination with `pageMode`, `skipKey`, `limitKey`, etc.

---

Need help or want to contribute?

→ Visit [GitHub](https://github.com/panahi-projects/react-forminate/tree/main) <br/>
→ Submit an issue or open a PR!
