---
title: "GridView Props Reference"
description: "Reference tables for every GridView prop in react-forminate: base field props, dynamicOptions for API requests, and pagination with types and defaults."
sidebar_label: "Props"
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
| `disabled`           | `boolean`             | Items can't be chosen; paging still works. |
| `required`           | `boolean`             | Whether the field is required       |
| `className`          | `string`              | Class for the grid container        |
| `styles`             | `React.CSSProperties` | Inline styles for grid container    |
| `itemsClassName`     | `string`              | Class for individual grid items     |
| `itemsStyles`        | `React.CSSProperties` | Inline styles for grid items        |
| `classNames`         | `object`              | Classes for the parts `grid`, `gridItem`, `gridImage`, `gridLabel`, `gridPrice`, `pagination`, `pageButton`, `optionsStatus` and `optionsRetry` |
| `containerClassName` | `string`              | Class for the entire field wrapper  |
| `containerStyles`    | `React.CSSProperties` | Styles for field wrapper            |

### **`dynamicOptions` (Advanced API Fetching)**

| Prop Name           | Type                          | Description                                                         |
| ------------------- | ----------------------------- | ------------------------------------------------------------------- |
| `endpoint`          | `string`                      | API endpoint to fetch data. Can include `{{fieldId}}` placeholders. |
| `method`            | `"GET"`, `"POST"`, `"PUT"`, `"PATCH"` or `"DELETE"` | HTTP method (default: `"GET"`).                   |
| `dependsOn`         | `string` or `string[]`        | Field ids. A change loads the grid again from the first page and clears a choice that is not on that page. |
| `params`            | `Record<string, string>`      | Query parameter name → `fieldId` whose current value is sent.       |
| `headers`           | `Record<string, string>`      | Optional custom headers.                                            |
| `transformResponse` | `(res) => { label, value }[]` | Function to transform API response.                                 |
| `resultPath`        | `string`                      | Path to extract list (e.g., `data.items`).                          |
| `fetchOnInit`       | `boolean`                     | Default: `true`. With `false` the grid loads when a field in `dependsOn` changes. |
| `status`            | `object`                      | Since 1.3.0: `visible`, `loadingText`, `emptyText`, `errorText` and `retryText`, shown below the grid. See [Loading, Empty and Failed States](../../advanced-features/dynamic-options.mdx#loading-empty-and-failed-states). |

### **`pagination` (Dynamic Pagination)**

| Prop           | Type                 | Description                                          |
| -------------- | -------------------- | ---------------------------------------------------- |
| `limit`        | `number`             | Items per page (default: 10)                         |
| `maxPage`      | `number`             | Optional max page limit                              |
| `pageKey`      | `string`             | Key for page (default: "page")                       |
| `limitKey`     | `string`             | Key for limit (default: "limit")                     |
| `skipKey`      | `string`             | If using skip-based pagination                       |
| `pageMode`     | `"page"` or `"skip"` | Whether to use page or skip mode                     |
| `startPage`    | `number`             | Number of the first page in your API, e.g. `0` (default: 1) |
| `metadataPath` | `string`             | Deprecated: has no effect. Use `maxPage`             |
