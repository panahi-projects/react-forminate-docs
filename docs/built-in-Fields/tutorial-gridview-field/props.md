---
sidebar_position: 4
---

# Props

The `GridViewField` in `react-forminate` supports dynamic API-driven data loading with flexible pagination strategies. This document covers how to configure various real-world scenarios using the `dynamicOptions.pagination` object.

---

## 🔧 Props Reference

### **Base Props (From `BaseField`)**

| Prop Name            | Type                  | Description                         |
| -------------------- | --------------------- | ----------------------------------- |
| `fieldId`            | `string`              | Unique identifier for the field.    |
| `label`              | `string`              | Label for the field.                |
| `disabled`           | `boolean`             | Not applied by GridView in 1.1.0-beta.15. |
| `required`           | `boolean`             | Whether the field is required       |
| `className`          | `string`              | Class for the grid container        |
| `styles`             | `React.CSSProperties` | Inline styles for grid container    |
| `itemsClassName`     | `string`              | Class for individual grid items     |
| `itemsStyles`        | `React.CSSProperties` | Inline styles for grid items        |
| `containerClassName` | `string`              | Class for the entire field wrapper  |
| `containerStyles`    | `React.CSSProperties` | Styles for field wrapper            |

### **`dynamicOptions` (Advanced API Fetching)**

| Prop Name           | Type                          | Description                                                         |
| ------------------- | ----------------------------- | ------------------------------------------------------------------- |
| `endpoint`          | `string`                      | API endpoint to fetch data. Can include `{{fieldId}}` placeholders. |
| `method`            | `"GET"`, `"POST"`, `"PUT"`, `"PATCH"` or `"DELETE"` | HTTP method (default: `"GET"`).                   |
| `dependsOn`         | `string` or `string[]`        | Not used by GridView in 1.1.0-beta.15: a change doesn't re-fetch.   |
| `params`            | `Record<string, string>`      | Query parameter name → `fieldId` whose current value is sent.       |
| `headers`           | `Record<string, string>`      | Optional custom headers.                                            |
| `transformResponse` | `(res) => { label, value }[]` | Function to transform API response.                                 |
| `resultPath`        | `string`                      | Path to extract list (e.g., `data.items`).                          |
| `fetchOnInit`       | `boolean`                     | Whether to fetch on mount (default: `true`).                        |

### **`pagination` (Dynamic Pagination)**

| Prop           | Type                 | Description                                          |
| -------------- | -------------------- | ---------------------------------------------------- |
| `limit`        | `number`             | Items per page (default: 10)                         |
| `maxPage`      | `number`             | Optional max page limit                              |
| `pageKey`      | `string`             | Key for page (default: "page")                       |
| `limitKey`     | `string`             | Key for limit (default: "limit")                     |
| `skipKey`      | `string`             | If using skip-based pagination                       |
| `pageMode`     | `"page"` or `"skip"` | Whether to use page or skip mode                     |
| `startPage`    | `number`             | Starting page (default: 1)                           |
| `metadataPath` | `string`             | Typed, but not used in 1.1.0-beta.15                 |
