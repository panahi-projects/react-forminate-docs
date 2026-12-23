---
title: "GridView Advanced Usage"
description: "Go further with the GridView field: styling grid items, endpoints that depend on other fields, transforming API responses, events and validation."
sidebar_label: "Advanced Usage"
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
  endpoint: "https://api.example.com/products?category={{categoryId}}&brand={{brandId}}",
  dependsOn: ["categoryId", "brandId"]
}
```

When a field in `dependsOn` changes, the GridView goes back to the first page and loads again, half a second after the last change. A chosen item that is not on that page is cleared.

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

`events` works like on other fields. `onCustomChange` runs when an item is chosen, `onCustomFocus` and `onCustomBlur` when the focus enters or leaves the grid.

### ✅ Validation

Use `required` and the standard validation array:

```ts
required: true,
validation: [
  { custom: (val) => typeof val === "number" && val > 0 },
];
```

### 💬 Tips

- Each item can have `label`, `value`, `image` and `price`. Other properties are ignored. A list of plain strings works too.

### 📎 Integration Checklist

- ✅ Use type: `"gridview"` in your schema
- ✅ Provide `dynamicOptions` to fetch and transform data
- ✅ Customize using styles or classes
- ✅ Handle pagination with `pageMode`, `skipKey`, `limitKey`, etc.

---

Need help or want to contribute?

→ Visit [GitHub](https://github.com/panahi-projects/react-forminate/tree/main) <br/>
→ Submit an issue or open a PR!
