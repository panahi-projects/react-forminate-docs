---
title: React-Forminate for AI agents
description: The whole react-forminate library on one page for AI coding agents and people. Schema, field types, validation, styling, hooks and full examples.
hide_table_of_contents: false
---

import AiToolbar from "@site/src/components/AiToolbar";

# React-Forminate for AI agents

Everything you need to build forms with **react-forminate 1.6.0** on one page: the schema, every field type, validation, conditional fields, options from an API, styling, hooks and custom fields, with complete examples and the mistakes to avoid.

It is written for AI coding agents (Claude, ChatGPT, Copilot, Cursor, …) and for people. The same text is available as plain Markdown at [llms-full.txt](https://react-forminate.netlify.app/llms-full.txt), and an index of all pages at [llms.txt](https://react-forminate.netlify.app/llms.txt).

<AiToolbar />

## Prompt for your AI agent

Paste this into your agent before you ask it to build a form:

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

### Add it to your project rules

To have every agent in a project use the library correctly, add this to `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md` or a file in `.cursor/rules/`:

```markdown
## Forms
Forms are built with react-forminate (schema-driven). Reference for agents:
https://react-forminate.netlify.app/llms-full.txt
Write a schema, render it with DynamicForm, check isValid in onSubmit.
```

## Rules of thumb

Read these first. Most mistakes come from one of them.

1. **One form is one schema.** `formId` is required and must be unique on the page. Every field needs a `fieldId` (unique in the form) and a `type`.
2. **`onSubmit(values, isValid)` is called on every submit**, also when the form is invalid. Return early when `isValid` is `false`.
3. **An `email` or `url` field doesn't check the format by itself.** Add `validation: [{ type: "email" }]` or `validation: [{ type: "url" }]`.
4. **Compare two fields with `equalTo`** written exactly like this: `{ type: "equalTo", equalTo: "{{password}}" }`. The double braces are needed; without them the text is compared as it is.
5. **Hidden and disabled fields are not validated**, and neither are the children of a hidden or disabled `group` or `container`. Their values **stay in `values`**: filter them yourself before you send them.
6. **A condition on a field that has no value yet** (`null` or `undefined`) **is false**, also with `not_equals`. To count the untouched field too, write `{ not: { dependsOn, condition: "equals", value } }`.
7. **Fields that were never changed and have no `_defaultValue` are missing from `values`.**
8. **`dynamicOptions` only load by themselves with `fetchOnInit: true`**, or when a field in `dependsOn` changes. Only a `gridview` loads without it.
9. **`group` needs a `label`** (it renders a `fieldset` with a `legend`).
10. **Computed props are synchronous.** Async work belongs in `dynamicOptions`, in a `custom` validation rule (it may return a Promise) or in your own code.
11. **Define a theme, `mergeClassNames` and the components you pass to a theme outside your React component**, so they are not created again on every render.
12. **Styles:** import `react-forminate/styles.css` once (or `react-forminate/layered.css` for Tailwind). With a `stepper` field, also import `react-forminate/extras.css` (or `react-forminate/extras-layered.css`): without it, nobody sees which step is current, done or locked. With a theme that has `unstyled: true`, import nothing.
13. **Next.js:** functions can't go from a server component to a client component. Put a schema with functions in a `"use client"` file. JSON may come from the server, also with stored functions (since 1.6.0): call `parseSchema` in the client component.
14. **The first failing validation rule wins.** Order the rules from general to specific.
15. **Empty fields that are not `required` skip all other rules.**
16. **Check a schema that your own code didn't write** (from an API, a user or a language model) with `validateSchema`, and set `allowedOrigins`. See "Schemas from untrusted sources".
17. **Send the data in `onSubmit`**, not in the `onClick` of a submit button: only `onSubmit` waits for dependent options.
18. **For a form in steps, use one `multiStep` field** (since 1.4.0). Don't build steps with `visibility` or several forms. To show the steps, add a `stepper` field (since 1.5.0) instead of building one.
19. **`visibility` skips a step, `stepLocked` stops the user in front of it, `disabled` does neither** (since 1.5.0). A lock is no protection: the server must check it too.
20. **One rule object checks one kind** (`{ type: "password" }` and `{ notEqualTo: … }` are two rules). Compare with other fields through `"{{fieldId}}"` in a limit, `when`, or `dependsOn` on a `custom` rule (since 1.6.0).
21. **To look something up on a change, blur or click, use an action in `events`** (since 1.6.0) and list the address in the `allowedEndpoints` prop. Without the prop, nothing is sent. Sending the form still belongs in `onSubmit`.

## Install

```bash
npm install react-forminate
```

React 18 or newer is required. The package has no other dependencies (since 1.3.0).

```tsx
import "react-forminate/styles.css"; // once, e.g. in main.tsx or app/layout.tsx
```

## A minimal form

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

## Schema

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

### DynamicForm props

| Prop | Type | Description |
|------|------|-------------|
| `formData` | `FormDataCollectionType` | The schema. Required |
| `onSubmit` | `(values, isValid) => void` | Called on every submit after the form was validated |
| `isLoading` | `boolean` | Disables the built-in submit button and shows `submit.loadingText` on it, or "Submitting..." |
| `formId` | `string` | The form's id for the hooks. Wins over `formData.formId` |
| `customProvider` | `React.FC` | Your own provider in place of the built-in `FormProvider` (advanced) |
| `allowedOrigins` | `string[]` | Since 1.2.0. `dynamicOptions` may only request the page's own origin and these. Unset: any site. Since 1.6.0 it limits requests in `events`, images of `content` and previews of `file` too. A schema can't set it. Inside a `FormProvider`, set it on the outermost `FormProvider` instead |
| `allowedEndpoints` | `string[]` | Since 1.6.0. The addresses that requests in `events` may go to: `"/api/forms/"` with everything below it, `"/api/lookup"` only itself. Unset: events send nothing. A prop only, on the outermost `FormProvider` if there is one |
| `onRequest` | `(url, init) => RequestInit or false or void` | Since 1.6.0. Called before each request of the schema, also those of `dynamicOptions`. `url` is always the full address. Returns what to add, e.g. `{ headers }`, or `false` to refuse. May be async |

### Form options

All are optional and go in `formData.options`.

| Option | Default | Description |
|--------|---------|-------------|
| `validateFieldsOnBlur` | `true` | `true`: a field is validated when it loses focus, then on every change. `false`: validated while typing |
| `scrollOnErrorValidation` | `false` | Scroll to the first invalid field on submit and focus it, once the whole check is complete. A `multiStep` form does this by itself |
| `theme` | none | A `FormTheme` for this form only (see Styling) |
| `disableDefaultStyling` | `false` | Older switch that removes the default classes of the controls. Prefer `theme.unstyled` |
| `layout` | block | `{ layoutType: "grid", layoutConfig }` (see Layout) |
| `submit` | visible | `{ visible, text, disabled, loadingText, className, styles, containerClassName, containerStyles, component }` |
| `debounce` | `500` | Since 1.3.0. Milliseconds from a change to its validation and to dependent requests. A field's own `debounce` wins. See Options from an API |
| `dynamicOptionsStatus` | visible | Since 1.3.0. `{ visible, loadingText, emptyText, errorText, retryText }`: what fields with `dynamicOptions` say below themselves |
| `skeleton` | visible | `{ visible, component }`: placeholder shown while a field type loads |
| `loading` | visible | `{ visible, component }`: overlay shown while field types that load on demand are loading |

```ts
options: {
  validateFieldsOnBlur: true,
  scrollOnErrorValidation: true,
  submit: { text: "Create account", className: "btn btn-primary" },
  layout: { layoutType: "grid" }
}
```

- `submit.visible: false` hides the button (use a `button` field or your own button instead).
- `submit.component` renders your element in place of the button. A `type="submit"` button inside it submits the form as usual.
- The submit button's default text is "Submit".
- `submit.disabled` (since 1.3.0) takes a boolean, a condition (see Conditional fields) or a computed value. While it holds, the form can't be submitted in any way; see Submitting.
- That overlay is `position: absolute`: give the form's container `position: relative`.

## Common field properties

Every field type accepts these.

| Property | Type | Description |
|----------|------|-------------|
| `fieldId` | `string` | Required. Key in `values` and `errors`, and the `id` of the control |
| `type` | `string` | Required. A built-in type or one you registered |
| `label` | `string` or computed | Label text |
| `description` | `string` or computed | Help text under the control |
| `required` | `boolean`, condition or computed | Adds a required check and a `*` to the label |
| `requiredMessage` | `string` or computed | Message when a required field is empty. Default: "This field is required." |
| `validation` | `FieldValidationRule[]` or computed | See Validation |
| `visibility` | `boolean`, condition or computed | See Conditional fields. Default: visible |
| `disabled` | `boolean`, condition or computed | Disables the control and skips its validation. On a `group` or `container` it covers all fields inside |
| `_defaultValue` | any | Initial value |
| `debounce` | `number` | Since 1.3.0. Milliseconds from a change of this field to its validation and to the requests that depend on it. Default: `options.debounce`, or 500 |
| `placeholder` | `string` or computed | For text-like fields and selects |
| `className` | `string` or computed | Classes of the control |
| `containerClassName` | `string` | Classes of the field's wrapper |
| `labelClassName` | `string` or computed | Classes of the label |
| `classNames` | object | Classes per part, e.g. `{ label: "…", error: "…" }` (see Styling) |
| `styles`, `containerStyles`, `labelStyles` | `CSSProperties` | Inline styles. `styles` is for the control |
| `errorClassName`, `errorStyles` | | Classes and styles of the error message |
| `descriptionClassName`, `descriptionStyles` | | Classes and styles of the description |
| `errorComponent` | `ComponentType` with prop `error` | Renders the error message |
| `descriptionComponent` | `ComponentType` | Renders the description |
| `disableDefaultStyling` | `boolean` | Removes the default classes of this control |
| `gridColumn`, `gridRow` | `number` or `string` | Columns and rows the field spans in a grid layout |
| `offsetColumnStart`, `offsetColumnEnd` | `number` or `string` | Empty columns before or after the field |
| `offsetColumnStartStyles`, `offsetColumnEndStyles` | `CSSProperties` | Styles of the empty areas |
| `offsetStartChildren`, `offsetEndChildren` | `ReactNode` | Content of the empty areas |
| `events` | object | Event callbacks, or actions as data (see Events) |
| `aria-*`, `role` | | Passed to the control, also as `ariaLabel` and so on. They win over the values the library sets |
| `meta`, `extraProps` | object | Free data for your own code and custom fields |

Any other valid HTML attribute in the schema, such as `autoComplete`, `inputMode`, `maxLength` or `enterKeyHint`, is passed to the control.

## Field types

| `type` | Renders | Value in `values` |
|--------|---------|-------------------|
| `text`, `email`, `password`, `tel`, `url`, `search` | `input` | `string` |
| `number` | `input type="number"` | `number`; `""` after it was cleared |
| `date` | `input type="date"` | `string`, `"YYYY-MM-DD"` |
| `textarea` | `textarea` | `string` |
| `select` | `select` | `string`: the chosen option's `value`, as text |
| `multiSelect` | Searchable dropdown with tags | array of values |
| `radio` | Radio group | the chosen option's `value`, as you wrote it (a number stays a number) |
| `checkbox` | One checkbox, or a group when it has `options` | one: `"true"` / `""` by default; group: array of the checked values, as you wrote them |
| `file` | File input | depends on `storageFormat` (default: `File`, or `File[]` with `multiple`) |
| `group` | `fieldset` with `legend` around `fields` | no value of its own |
| `container` | Layout box around `fields` | no value of its own |
| `multiStep` | Its `fields` one at a time, as steps, with "Next" and "Back" (since 1.4.0) | no value of its own |
| `stepper` | The steps of the `multiStep` field, with their state, to click on (since 1.5.0) | no value |
| `gridview` | Grid of cards from an API, with pagination | the chosen item's value |
| `button` | `button` | no value |
| `content` | Text, an image or React content | no value |
| `spacer` | Empty space | no value |

Fields inside `group`, `container` and `multiStep` store their values flat in `values`, by their own `fieldId`.

### Options

`select`, `multiSelect`, `radio` and `checkbox` take `options`:

```ts
options: ["Red", "Green"]                                    // value = label
options: [{ value: "de", label: "Germany" }, { value: 1, label: "One" }]
options: [{ value: "vip", label: "VIP (sold out)", disabled: true }]   // radio, and checkbox since 1.4.0
```

Options can also be computed from other values (see Computed props), or loaded from an API with `dynamicOptions` (`select`, `multiSelect`, `radio`, `checkbox`, `gridview`).

### Text-like fields

`text`, `number`, `email`, `password`, `tel`, `url`, `search`: `placeholder`, `autoComplete`, `autoFocus`, `autoCorrect`, `autoCapitalize`, `spellCheck`, `step` (number), `min`, `max`, `maxLength`, `inputMode`, … (HTML attributes are passed on).

### textarea

`rows`, `cols`, `placeholder`, `maxLength`, `wrap`.

### date

A native date input. Limit the range with a validation rule: `{ minDate: "2025-01-01", maxDate: "2025-12-31" }`.

### select

| Prop | Description |
|------|-------------|
| `options` | Options (see above) |
| `placeholder` | First, empty option. Default: "Select an option" |
| `dynamicOptions` | Load the options from an API |

A value that is not among the options shows the placeholder.

### multiSelect

Everything of `select`, plus:

| Prop | Default | Description |
|------|---------|-------------|
| `placeholder` | "Select options" | Text while nothing is selected |
| `showClearAll` | `false` | Shows a "Clear all" button |
| `debounceSearch` | none | Milliseconds to wait before the list is filtered |
| `icons` | built-in | Since 1.6.0. `{ chevron, remove, check }`: each a React element, a component or text, in stored JSON `{ "$host": "name" }` |

Use `{ minItems: 1 }` / `{ maxItems: 3 }` rules to limit the number of choices.

### radio

| Prop | Description |
|------|-------------|
| `options` | The choices |
| `dynamicOptions` | Load the choices from an API (since 1.3.0) |
| `layout` | `"inline"` (default) or `"column"` |
| `itemsClassName`, `itemsStyles` | Classes and styles of each option |
| `innerItemsClassName`, `innerItemsStyles` | Classes and styles inside each option |

### checkbox

Without `options` it is **one** checkbox (e.g. "I accept the terms"); with `options` it is a group and stores an array.

| Prop | Default | Description |
|------|---------|-------------|
| `options` | none | Turns it into a group |
| `dynamicOptions` | none | Load the choices from an API (since 1.3.0). Also turns it into a group |
| `singlePositiveAnswerValue` | `"true"` | Value of one checked checkbox. May be `true` |
| `singleNegativeAnswerValue` | `""` | Value of one unchecked checkbox. May be `false` |
| `layout` | `"column"` | `"inline"` for a row |

A `required` single checkbox must be checked, whatever its unchecked value is.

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

### file

| Prop | Default | Description |
|------|---------|-------------|
| `accept` | none | `"image/*"` or `["image/png", ".pdf"]` |
| `multiple` | `false` | Allow several files |
| `maxSizeMB` | none | Largest file size. Adds a validation rule by itself |
| `minFiles` | none | Fewest files. Adds a validation rule by itself |
| `fileTypes` | none | Allowed MIME types. Adds a validation rule by itself |
| `preview` | `true` | List the chosen files with a remove button; images are shown for `blobUrl` and `base64`. Since 1.6.0, if `allowedOrigins`, `allowedEndpoints` or `onRequest` is set, the site of a stored image, e.g. a CDN, has to be in `allowedOrigins` |
| `storageFormat` | `"file"` | What is stored: `file`, `fileList`, `base64`, `blobUrl`, `arrayBuffer`, `metadata` |
| `icons` | none | Since 1.6.0. `{ upload, remove }`: `upload` stands before the input, `remove` replaces the text "Remove". Values as for `multiSelect` |
| `onUpload`, `onRemove` | | `(files, fieldId)` after files were chosen, `(file, fieldId)` after one was removed. They get the values as stored |
| `onError` | | `(error, file)` when a file can't be read |

Send `File` values with `FormData`, not with `JSON.stringify`.

### group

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

### container

A layout box. It has no label of its own.

| Prop | Default | Description |
|------|---------|-------------|
| `fields` | | Child fields |
| `as` | `"div"` | Allowed tag (see content) or component to render, e.g. `"section"` |
| `columns` | `1` | Columns of its own grid |
| `gap` | `16` | Gap in px |
| `header`, `footer` | none | `ReactNode` before and after the fields |
| `itemsParentAttributes` | none | Per child, by `fieldId`: `{ colSpan, className, style, … }` for the child's cell |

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

### multiStep

Since 1.4.0. Shows its `fields` as steps, one at a time. Each step is a `group` or a `container`. A form can have one `multiStep`.

| Prop | Default | Description |
|------|---------|-------------|
| `fields` | | The steps |
| `nextText`, `backText` | `"Next"`, `"Back"` | Button texts. The last step shows the form's own submit button (`options.submit`) in place of "Next" |
| `progressText` | `"Step {{current}} of {{total}}"` | Line above the step. Can contain `{{current}}`, `{{total}}` and `{{label}}`, the step's label. `""` hides it. The numbers are always Western digits |
| `onStepChange` | none | `({ stepId, current, total }) => void`: called when the first step is shown and whenever one of these changes. It can't change the step |
| `initialStep` | the first step | `fieldId` of the step to start with, and to return to after a reset (since 1.5.0) |
| `lockedText` | `"You can't continue yet: a step is locked."` | Text beside "Next" while a locked step stops the user (since 1.5.0) |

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

- **"Next"** and Enter validate only the current step, wait for asynchronous rules, and stay on the step with the focus on its first error. `onSubmit` is not called. **"Back"** validates nothing and keeps all values and chosen files.
- **`onSubmit` is called only from the last step**, with the values of all steps. The whole form is checked again then: if an earlier step has an error, it opens, and `onSubmit(values, false)` is still called.
- **Put a condition on the step**, not on all of its fields, or the step is shown empty. Fields of a skipped step are not validated, but values entered before stay in `values`.
- **`disabled` on a step doesn't block it**: its fields are read-only and not validated, and the user still passes through. Use `visibility` to leave a step out.
- `options.submit.disabled` blocks only the last step. `resetForm` goes back to the first one.
- Fields outside the `multiStep` stay visible on every step and are checked on submit only.
- Don't put a `buttonType: "submit"` button in a step: it does the same as "Next".
- Users jump to a step with a `stepper` field (below). Code can't open a step; it can only set `initialStep`.

**Locked steps** (since 1.5.0). `stepLocked` on a step takes `true`, `false`, a condition or a function. While it holds, neither "Next" nor a `stepper` gets to the step or past it, and the form can't be submitted:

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

- If the current step gets locked, the user can still edit it and go "Back", but not continue or submit. A `buttonType: "submit"` button is stopped too: its `onClick` isn't called.
- Once the user has seen a later step, the lock stops nothing: "Next" and "Back" pass over the locked step.
- **A lock is no protection.** The server must check it.
- Write `not` with `equals`, never `not_equals`: that is false for a field without a value, so the step starts open.
- Don't lock a step because it is finished: if it is the last one, the form can't be submitted. Don't let a lock depend on a field in its own step: after "Back" the value can't be corrected.
- What can't be evaluated (a malformed condition, a function that throws) counts as locked.

**Progress outside the form.** A function can't be part of JSON, so attach `onStepChange` in your code:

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

### stepper

Since 1.5.0. Shows the steps of the `multiStep` field in the same form, with their state, and opens them on a click. Import `react-forminate/extras.css` once: without it the stepper is a plain list whose states only screen readers get.

| Prop | Default | Description |
|------|---------|-------------|
| `variant` | `"numbers"` | `"numbers"`, `"dots"`, `"bar"` or `"tabs"` |
| `orientation` | `"horizontal"` | `"horizontal"` or `"vertical"`. A `bar` is always horizontal |
| `allow` | `"visited"` | What a click opens: `"none"`, `"visited"` (earlier steps and those already seen) or `"any"` (every step up to a locked one) |
| `for` | the only one | `fieldId` of the `multiStep` field |
| `ariaLabel` | `label`, else `"Steps"` | Name for screen readers |
| `doneText`, `errorText`, `lockedText` | `"completed"`, `"has errors"`, `"locked"` | What a screen reader adds to a step. Not the `lockedText` of the `multiStep` |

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

- The names of the steps are their `label`s. Give every step one.
- Going back checks nothing. Going forward checks the current step and those on the way, and opens the first one with an error.
- In a narrow place only the current step shows its label; `tabs` scroll sideways. For many steps or long labels use `tabs` or a vertical stepper.
- CSS variables: `--form-stepper-color`, `--form-stepper-on-color`, `--form-stepper-error`, `--form-stepper-line`, `--form-stepper-size`. The colors default to the `--rf-*` tokens.
- Each `stepperItem` has `data-state` (`upcoming`, `visited`, `done` or `error`), `data-current` and `data-locked`, e.g. `data-[state=done]:text-green-600` in Tailwind.

### button

| Prop | Default | Description |
|------|---------|-------------|
| `text` | | Button text |
| `buttonType` | `"button"` | `"button"`, `"submit"` or `"reset"` |
| `onClick` | | `(event, values, isValid) => void`. `isValid` is only passed by a submit button |
| `variant` | none | `primary`, `secondary`, `tertiary`, `link` |
| `size` | none | `small`, `medium`, `large` |
| `loading` | `false` | Shows a loading state and disables the button |
| `icon`, `iconPosition` | `"left"` | An icon, `"left"` or `"right"` of the text |
| `iconSize`, `iconColor`, `iconBackgroundColor` | none | Size in px and colors of the icon |

A `buttonType: "submit"` button submits the form like the built-in one, so the form's `onSubmit` runs. It is disabled while `options.submit.disabled` holds (since 1.3.1). A reset, or "Back" in a `multiStep` form, during a slow asynchronous rule gives its submit up: neither `onClick` nor `onSubmit` is called (since 1.4.0). The same holds while a locked step stops the user (since 1.5.0). A `"reset"` button resets the form.

### content

Text, an image or React content between the fields.

```ts
{ fieldId: "note", type: "content", as: "p", content: "All prices include VAT." }
```

`content` can be computed: `content: ({ values }) => "Total: " + values.qty * 10`. `as` defaults to `"div"`.

An image, since 1.6.0:

```ts
{ fieldId: "logo", type: "content", src: "https://cdn.example.com/logo.svg", alt: "Example Ltd", width: 96, height: 96 }
```

- `src` is an `http(s)` address, a relative one or `data:image/…`. It takes no placeholders and can't be computed. Never store a `blob:` address.
- Always set `alt`, `""` if the image only decorates. `width` and `height` are pixels or percentages.
- `styles: { marginInlineStart: "auto" }` moves it to the end of its place. With `content` or `as`, both stand in one element, the image first.
- With `allowedOrigins`, `allowedEndpoints` or `onRequest`, only the sites that `dynamicOptions` may use work, and `data:`.

As a tag name, `as` on `content`, `container`, `group` and `spacer` accepts only `div`, `span`, `p`, `section`, `article`, `main`, `header`, `footer`, `aside`, `nav`, `fieldset`, `h1` to `h6`, `ul`, `ol`, `li`, `blockquote`, `pre`, `code`, `small`, `strong`, `em`, `label`, `figure`, `figcaption`, and `hr` on an empty `content` or `spacer`. Any other tag renders as a `div`, with a console warning. For another element, such as a link, pass a React component.

### spacer

```ts
{ fieldId: "gap1", type: "spacer", height: 24 }   // width defaults to "100%", height to 16
```

### gridview

Cards loaded from an API, for picking one item (e.g. a product or a plan).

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

Items are `{ value, label, image?, price? }` or plain strings. A gridview fetches when it mounts, unless `fetchOnInit: false`. When a field in `dependsOn` changes, it goes back to the first page, loads again and clears a choice that is not on that page. It says below the grid that it is loading, empty or failed (see Options from an API).

## Computed props

These props can be **computed from the form's values**: `label`, `required`, `disabled`, `visibility`, `className`, `options`, `placeholder`, `validation`, `requiredMessage`, `content`, since 1.3.0 `description` and `labelClassName`, and since 1.5.0 `stepLocked` on a step.

Three ways to write one:

```ts
// 1. A plain value
required: true

// 2. A function: the values it reads are tracked for you
required: ({ values }) => values.contact === "phone"

// 3. An object with the fields it depends on
required: { fn: ({ values }) => values.contact === "phone", dependsOn: ["contact"] }
```

The function receives `{ fieldId, values, fieldSchema, formSchema }` and must return the value **synchronously**. A function that returns a promise, or throws (since 1.3.1; before, it broke the form), is ignored with a console warning: `defaultValue` is used if set, otherwise the prop counts as not set. Then `required` stays on, `options` is an empty list, a field with a failing `visibility` is shown, and with a failing `options.submit.disabled` or `stepLocked` the form can't be submitted. A function that threw runs again when any value changes.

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

When computed `options` change, a selected value that is no longer offered is cleared.

## Conditional fields

`visibility` shows or hides a field. Since 1.3.0, `disabled`, `required` and `options.submit.disabled` take the same conditions, and since 1.5.0 `stepLocked` on a step. Use a condition for simple rules and a function for anything else:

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

| `condition` | True when the value of `dependsOn` … |
|-------------|----------------------------------------|
| `equals` / `not_equals` | is / isn't `value` |
| `greater_than`, `greater_than_or_equal` | is greater (or equal) |
| `less_than`, `less_than_or_equal` | is smaller (or equal) |
| `contains` / `not_contains` | contains / doesn't contain `value`: a part of a text, or a whole item of an array |
| `in` / `not_in` | is / isn't one of the values in an array `value` |

- Numbers in text count as numbers: `"9"` is less than `18`, and `"1"` equals `1`.
- With an array `dependsOn`, `equals` and the comparisons are true when **any** of the fields matches; `not_equals`, `not_contains` and `not_in` when **none** of them matches, also while all are untouched. To require a match in every field, use `and`.
- With a single `dependsOn`, every condition is false while that value is `null` or `undefined`, `not_equals` included. `{ not: { … condition: "equals" … } }` is true then. An emptied text field or an unchecked checkbox holds `""`, which counts as a value.
- There is no `empty` / `not_empty` condition: use a function, `({ values }) => !!values.email`.
- `in` and `not_in` need an array `value`: `{ dependsOn: "plan", condition: "in", value: ["a", "b"] }`.
- A single checkbox stores `"true"` when checked (or your `singlePositiveAnswerValue`): `{ dependsOn: "newsletter", condition: "equals", value: "true" }`.
- `visibility` on a `group` or `container` hides all its fields.

**Combining conditions** (since 1.3.0): `{ and: [...] }` is true when all parts are, `{ or: [...] }` when at least one is, `{ not: condition }` when the condition is false. One object holds one of the three; nest them as you like, up to 1000 parts.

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

**A malformed condition** (a missing part, an empty list, an unknown operator) shows the field, except that a single condition with an unknown operator hides it. In `required` it keeps the field required, in `disabled` the field stays enabled, and in `options.submit.disabled` the form can't be submitted. It only matters if the result depends on it. `validateSchema` reports it.

## Validation

`validation` is a list of rules. They run in order; the first failing one sets the error.

```ts
validation: [
  { minLength: 3, message: "At least 3 characters" },
  { pattern: "^[a-z0-9_]+$", message: "Lowercase letters, digits and _ only" }
]
```

| Rule | Checks | Default message |
|------|--------|-----------------|
| `required: true` on the field | Not empty (a required single checkbox must be checked) | "This field is required." (or `requiredMessage`) |
| `{ type: "email" }` | Email format | "Invalid email format." |
| `{ type: "url" }` | URL. Options: `requireAbsolute`, `requireHttps`, `allowRelative`, `validateAs: "ip"` or `"ipPort"` | "Invalid URL format" |
| `{ minLength, maxLength }` | Length of text | "Length must be minimum N characters" / maximum |
| `{ min, max }` | Number range | "Value must be minimum N" / maximum |
| `{ minDate, maxDate }` | Date range, e.g. `"2025-01-01"` | "Date must be after …" / before |
| `{ minItems, maxItems }` | Number of items (multiSelect, checkbox group, files) | "Array must contain minimum N items" / maximum |
| `{ pattern: "regex" }` | Regular expression, written as a string | "Pattern validation failed." |
| `{ type: "password" }` | Strength. Defaults: `minLength: 8`, `requireUpperCase`, `requireLowerCase`, `requireNumber`, `requireSpecialChar` all `true`; `specialCharsPattern` | Lists what is missing |
| `{ type: "equalTo", equalTo: "{{fieldId}}" }` | Same value as another field. `caseSensitive` (default `true`). `equalTo` can also be `(values) => value` | "Values do not match." |
| `{ notEqualTo: "{{fieldId}}" }` | Since 1.6.0. Differs from another field, a fixed value or `(values) => value`. `5` and `"5"` are equal here | "Values must not match." |
| `{ integer: true }` | Since 1.6.0. Whole number | "Value must be a whole number." |
| `{ multipleOf: 0.5 }` | Since 1.6.0. Multiple of a number | "Value must be a multiple of N." |
| `{ custom: (value) => boolean }` | Your check. May return a Promise | "Custom validation failed." |
| `{ type: "number" }`, `"array"`, `"date"` | The value's type | |
| `maxSizeMB`, `minFiles`, `fileTypes` on a `file` field | Files | Added for you |

Every rule takes a `message`. Rules are picked by `type`, or by the first key they contain (`minLength`/`maxLength` → length, `min`/`max` → number, and so on), so put one kind of check in each rule.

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

**Rules that use other fields** (since 1.6.0):

```ts
validation: [
  { minDate: "{{startDate}}", message: "Must not be before the start date" },
  { minLength: 5, when: { dependsOn: "country", condition: "equals", value: "DE" } },
  { custom: (value, { budget }) => Number(value) <= budget, dependsOn: ["budget"], message: "Over your budget" }
]
```

- `"{{fieldId}}"`, as the whole text, is the value of another field in `minLength`, `maxLength`, `min`, `max`, `multipleOf`, `minDate`, `maxDate`, `minItems` and `maxItems`. While that field is empty, there is no limit. The value of a hidden field counts: add a `when` if it shouldn't.
- `when` on any built-in rule takes a condition (see Conditional fields). The rule applies while it holds, and if it is malformed. It can't make a field required: give `required` the condition.
- `dependsOn` gives a `custom` function the values of the listed fields as its second argument. Without it, the function gets only the field's own value.
- When a value changes, fields whose rules use it are checked again if they were checked before.

For a check that many forms share, register your own strategy. It gets all values:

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

**When validation runs**

- With `validateFieldsOnBlur: true` (default): when a field loses focus for the first time, then on each change (debounced by 500 ms per field, or by `debounce`).
- With `validateFieldsOnBlur: false`: on each change while typing.
- `checkbox` and `radio` groups: when the user leaves the group, not between its options.
- On submit: all visible, enabled fields.
- On "Next" in a `multiStep` form: the visible, enabled fields of the current step.
- Empty fields that are not `required` pass all rules. Hidden and disabled fields are not validated.

## Options from an API

`dynamicOptions` loads the options of a `select`, `multiSelect`, `radio`, `checkbox` or `gridview` (`radio` and `checkbox` since 1.3.0).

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

| Key | Default | Description |
|-----|---------|-------------|
| `endpoint` | | Required. URL; `{{fieldId}}` is replaced by that field's value, URL-encoded unless it is at the very start. A relative URL is put after the schema's `baseUrl` |
| `method` | `"GET"` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`. No body is sent; values go in the URL |
| `headers` | none | Request headers, e.g. `Authorization` |
| `params` | none | Query parameters from fields: `{ q: "searchField" }` adds `?q=<value of searchField>` |
| `dependsOn` | none | Field id or ids. A change refetches the options and clears a choice that is no longer offered |
| `fetchOnInit` | `false` | Load when the form mounts. Needed for a select that depends on nothing |
| `resultPath` | none | Path to the list in the response, e.g. `"data.items"`. Applied before `transformResponse` |
| `transformResponse` | none | `(response) => { value, label }[]` or `string[]` |
| `pagination` | `limit: 10` | `{ limit, pageKey: "page", limitKey: "limit", pageMode: "page" or "skip", skipKey: "skip", startPage: 1, maxPage }` |
| `cacheTime` | `30000` | Milliseconds before the same request is sent again |
| `forceRefresh` | `false` | Ignore the cache |
| `status` | the form's | Since 1.3.0. `{ visible, loadingText, emptyText, errorText, retryText }` for this field. Wins over `options.dynamicOptionsStatus`, key by key |

- Without `transformResponse`, the response (after `resultPath`) must already be `{ value, label }[]` or `string[]`.
- Every request carries `page` and `limit` query parameters (`?page=1&limit=10` by default).
- A failed request (also a 4xx or 5xx status) is tried once more, then the options are empty, the field says so and the error is logged. A response that is not a list is an error too.
- The value of a `password` field is never put into a request, neither in `endpoint` nor in `params`, since 1.6.0 also not that of another form with the same `FormProvider`. The values in one request have at most 100,000 characters together, or it counts as failed.
- With the `allowedOrigins` prop, a request to an origin that is not listed is not sent; it counts as failed.
- If a `dependsOn` field changes while a request is running, the outdated answer is ignored (reliably since 1.3.1).
- Requests are made in the browser, also with SSR.
- Options that don't need the network are better written as computed `options` (see Computed props).

### Loading, empty and failed options

Since 1.3.0, a field with `dynamicOptions` shows a line below it, announced to screen readers: "Loading..." (after 0.3 seconds, in a `gridview` at once), "No options available." or "The options could not be loaded." with a "Try again" button. Set the texts for the form, or for one field in `dynamicOptions.status`:

```ts
options: {
  dynamicOptionsStatus: { loadingText: "…", emptyText: "…", errorText: "…", retryText: "…" }  // visible: false turns it off
}
```

- Style it with the theme parts `optionsStatus` and `optionsRetry`.
- Read the state with `useFormMeta().dynamicOptionsState[fieldId]`: `"loading"`, `"failed"` or `undefined`. A loaded, empty list is `dynamicOptions[fieldId]` with no items.
- Requesting the same options again, once `cacheTime` is over, shows nothing, and a failure then keeps the options.

### Debounce

`debounce` (since 1.3.0) goes on the field the user types in, or in `options` for all fields. Anything that is not a number of 0 or more is ignored.

```ts
options: { debounce: 300 },
fields: [{ fieldId: "query", type: "text", label: "Search", debounce: 800 }]
```

Once it is set, whatever its value:

- A dependent field with `fetchOnInit: true` waits too. Without it, such a field sends a request on every key.
- A submit sends the outstanding requests of dependent fields at once and waits for the answers, so it never sends a choice that is no longer offered. After a failed request the old choice is cleared and the submit goes on.
- **Give these endpoints a timeout on the server.** The library sets none: an endpoint that never answers holds the submit back until the form is reset, and the button doesn't show it.

A submit always validates the latest values, with or without `debounce`.

## Layout

By default each field takes a full row. For columns, turn on the 12-column grid:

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

- `layoutType`: `"grid"`, `"flex"` or `"block"` (default).
- `layoutConfig` takes CSS: `gridTemplateColumns` (default `"repeat(12, 1fr)"`), `columnGap` (default `"1rem"`), `rowGap`, `gap`, `alignItems`, …
- `gridColumn` is the number of columns a field spans (default: the full row).
- For a responsive layout, use classes instead: `theme.classNames.fields: "grid gap-4 sm:grid-cols-2"` and `containerClassName: "sm:col-span-2"` (see Styling).
- `container` (with `columns`) and `group` structure parts of a form.

## Events

Callbacks go in `events`. They run in addition to the library's own handling:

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

Available: `onCustomChange`, `onCustomBlur`, `onCustomFocus`, `onCustomKeyDown`, `onCustomKeyUp`, `onCustomClick`, `onCustomMouseEnter`, `onCustomMouseLeave`, `onCustomMouseDown`, `onCustomContextMenu`, `onCustomSearch` (multiSelect: `(options, selected, fieldId, searchText)`), `onCustomUpload`, `onCustomRemove` (file), `onCustomChangeItems`, `onCustomAddItems`, `onCustomRemoveItems`.

To set another field when one changes, call `setValue` from `useFormActions` (see Hooks), or compute the other field's props. Since 1.6.0, an action can do it too.

### Actions and requests on events

Since 1.6.0, an entry of `events` can be data instead of a function: one action object, or a list that is done in order. It works in JSON.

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

| Action | What it does (in one object, in this order) |
|--------|--------------|
| `set` | `{ fieldId: value }`. Sets values and checks them; doesn't call the `onCustomChange` of that field |
| `setOptions` | `{ fieldId: list }` of a `select`, `multiSelect`, `radio` or `checkbox` without `dynamicOptions`: texts or `{ value, label, disabled }` |
| `message`, `tone` | Text below the field until its value changes. `tone`: `"info"`, `"success"`, `"error"`. It never stops a submit |
| `run` | `({ fieldId, value, values, response, status, signal }) => actions`. May be async |
| `if`, `then`, `else` | A condition. `dependsOn` can be `"$response.found"` or `"$status"`, without braces |
| `request`, `onSuccess`, `onError` | `request` takes `endpoint`, `method` (`GET`), `query`, `body` (JSON), `headers`, `delay`, `timeout` (at most 30000 ms) and `loadingText` |

- **`allowedEndpoints` is required**: without it, no event sends anything. With `allowedOrigins`, another site has to be in both.
- Placeholders: `"{{fieldId}}"`, and after an answer `"{{$response.a.b}}"` and `"{{$status}}"`. A value that is only a placeholder keeps its type. They are URL-encoded in `endpoint`.
- `onError` follows a network error, a status outside 200 to 299, a timeout, a redirect, a refused address and an answer that is no JSON. Without it, the field shows "The request failed. Please try again."
- While the user types, set `delay`: each new event starts over. A newer event, a reset or a change of a sent value cancels the request.
- `headers` in a schema: only `Accept`, `Accept-Language` and `Content-Type`. Add a token in the `onRequest` prop, after a look at `url`: `new URL(url).origin === location.origin`. `url` never starts with `/`.
- With `allowedEndpoints` or `onRequest`, and without `allowedOrigins`, `dynamicOptions` reach only your own site and the sites in `allowedEndpoints`.
- At most 10 requests per event, and 100,000 characters for an address with its `query`. Passwords are never sent. Your server has to check the user's rights.

## Submitting

**Built-in button** (default). Change it with `options.submit`, or replace it with `options.submit.component`:

```tsx
options: {
  submit: { component: <button type="submit" className="btn-primary">Send</button> }
}
```

**A button field in the schema**:

```ts
options: { submit: { visible: false } },
fields: [
  /* … */
  { fieldId: "save", type: "button", text: "Save", buttonType: "submit" }
]
```

**A button outside the form**: wrap both in `FormRegistryProvider` and use the form's `formId`:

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

**Disable the submit** until something is true (since 1.3.0):

```ts
options: {
  submit: { disabled: { not: { dependsOn: "terms", condition: "equals", value: "true" } } }
}
```

- While it holds, Enter and `requestSubmit()` do nothing either: no validation, no `onSubmit`.
- Use `not` with `equals`, not `not_equals`: an untouched checkbox has no value, so `not_equals` is false and the button would start enabled.
- A `button` field with `buttonType: "submit"` is disabled too, and its `onClick` doesn't run (since 1.3.1). Your own `submit.component` is not disabled for you.

**Double submits:** return the promise from `onSubmit`. Further submits are ignored until it settles; a promise that never settles blocks the form until it is reset.

**Changes during the check** (since 1.4.0): if a value changes while an asynchronous rule runs, the form is checked again. `onSubmit`, and the `onClick` of a submit button field, get the values on screen with their own `isValid`. A slow rule can therefore run more than once per submit. `resetForm` during the check doesn't stop the form's own submit: the values from before the reset are sent.

**While saving**, set `submit.loadingText` (since 1.3.0) and return the promise from `onSubmit`. The built-in button shows the text and is `aria-disabled` until the promise settles:

```tsx
<DynamicForm
  formData={{ ...schema, options: { submit: { text: "Save", loadingText: "Saving…" } } }}
  onSubmit={async (values, isValid) => {
    if (isValid) await api.save(values);
  }}
/>
```

Or pass `isLoading` to disable the built-in button yourself; it shows `loadingText`, or "Submitting...". Your own `submit.component` is not changed for you.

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

## Hooks

Inside the form (e.g. in a custom field) call the hooks without a `formId`. Anywhere else, wrap the app or page once in `FormRegistryProvider` and pass the `formId`.

| Hook | Returns |
|------|---------|
| `useFormValues(formId?)` | All values |
| `useFormValue(fieldId, formId?)` | One value; re-renders only when it changes |
| `useFormErrors(formId?)` | All errors, `Record<fieldId, string>` |
| `useFormError(fieldId, formId?)` | One error, `""` when valid |
| `useFormActions(formId?)` | Actions, see below |
| `useFormMeta(formId?)` | `{ formSchema, formOptions, touched, blurred, dynamicOptions, dynamicOptionsState }` (the last since 1.3.0) |
| `useFormSchema`, `useFormOptions`, `useFormTouched`, `useFormBlurred`, `useFormDynamicOptions` | One part of the meta |
| `useFormFieldSchema(fieldId, formId?)` | The field's schema with its computed props resolved |
| `useShouldShowField(fieldId, formId?)` | `true` while the field is visible |
| `useFormTheme()` | The current theme |
| `useForm()` | Older all-in-one hook: values, errors, actions, … |

**Actions** from `useFormActions`:

| Action | Description |
|--------|-------------|
| `setValue(fieldId, value)` | Sets a value, as if the user typed it |
| `validateField(fieldId, value)` | Validates one field |
| `validateForm(schema, fieldIds?)` | Validates all fields, or since 1.4.0 only those in the list (ids of input fields, not of groups), leaving the errors of the others alone; `Promise<boolean>` |
| `resetForm()` | Back to the initial values, errors cleared, dependent options loaded again |
| `setTouched(fieldId, bool)`, `setBlurred(fieldId, bool)` | Touched / blurred state |
| `getFieldSchema(fieldId)` | A field's schema with its computed props resolved |
| `shouldShowField(field)` | Visibility of a field schema |
| `fetchDynamicOptions(fieldId, values?, { page, limit }?)` | Loads a field's options now |

A form registers after its first render: until then `useFormActions(formId)` returns an empty object. Call actions from event handlers or effects.

## Styling

Pick one way, or combine them:

| You want | Do this |
|----------|---------|
| The default look in your colors | Import `react-forminate/styles.css` and set `--rf-*` CSS variables |
| Tailwind, Bootstrap, CSS Modules or your own CSS | A theme with `unstyled: true` and `classNames` |
| The default look, adjusted with Tailwind v4 | Import `react-forminate/layered.css` and give classes in a theme |
| shadcn/ui, MUI or other components | `theme.components` |
| One field | `className`, `containerClassName`, `classNames` on the field |

### Design tokens

```css
:root {
  --rf-primary: #7c3aed;
  --rf-primary-hover: #6d28d9;
  --rf-radius: 10px;
}
```

Tokens: `--rf-primary`, `--rf-primary-hover`, `--rf-on-primary`, `--rf-text`, `--rf-text-muted`, `--rf-background`, `--rf-background-muted`, `--rf-border`, `--rf-border-strong`, `--rf-selected`, `--rf-tag`, `--rf-ring`, `--rf-error`, `--rf-error-ring`, `--rf-radius`, `--rf-height`, `--rf-padding`, `--rf-font`, `--rf-font-size`, `--rf-select-arrow`.

### Theme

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

| Theme key | Description |
|-----------|-------------|
| `classNames` | Classes per part, for all field types |
| `fields` | Classes per part for one field type, e.g. `fields.select.input`. Used **in place of** `classNames` for that part |
| `unstyled` | Leave out all default classes |
| `mergeClassNames` | `(...classNames) => string`, e.g. `twMerge`. Default: joined with a space |
| `components` | Your components for `input`, `textarea`, `select`, `checkbox`, `radio`, `button` |

- `FormThemeProvider` styles every form below it; `options.theme` styles one form and wins over the provider, part by part. `fields[type]` beats `classNames` wherever each is written.
- A field's own `className`, `containerClassName` and `classNames` are added to the theme's.
- `submit` falls back to the classes of `button`.
- `inputError` is added to `input` while the field has an error. `errorPlaceholder` takes the error's place while there is none; give it the error's height so the form doesn't jump.
- Tailwind only generates classes it finds in your source. Classes that arrive in a JSON schema from a server need a safelist (`@source inline(...)` in Tailwind v4).

### Parts of a form

| Belongs to | Parts |
|------------|-------|
| Form | `form`, `fields`, `submitContainer`, `submit` |
| Every field | `container`, `label`, `required`, `description`, `error`, `errorPlaceholder` |
| Text, number, date, file, select, textarea, multiSelect | `input`, `inputError` |
| Checkbox and radio | `options`, `option`, `optionInput`, `optionLabel` |
| Button | `button` |
| Group | `group`, `legend` |
| multiSelect | `tag`, `tagRemove`, `clearAll`, `chevron`, `placeholder`, `dropdown`, `search`, `searchInput`, `dropdownOption` |
| gridview | `grid`, `gridItem`, `gridImage`, `gridLabel`, `gridPrice`, `pagination`, `pageButton` |
| file | `filePreview`, `fileRemove`, since 1.6.0 `uploadIcon` |
| Fields with `dynamicOptions` | `optionsStatus`, `optionsRetry` (a plain `button`, without the classes of `button`) |
| Fields with actions in `events` (since 1.6.0) | `eventMessage`, with `data-tone`: `info`, `success`, `error` or `loading` |
| multiStep (since 1.4.0) | `stepProgress` (the line above), `stepNav` (the row of buttons). "Next" uses `submit`, "Back" uses `button`. Since 1.5.0 `stepLocked` (the `lockedText`) |
| stepper (since 1.5.0) | `stepper`, `stepperList`, `stepperItem`, `stepperButton`, `stepperMarker`, `stepperLabel` |

The skeletons that stand for fields while they load have the class `.rf-skeleton` (before 1.3.0: `.react-loading-skeleton`).

### Tailwind v4 on top of the default look

```css
@layer theme, base, react-forminate, components, utilities;
@import "tailwindcss";
@import "react-forminate/layered.css";   /* instead of styles.css, not together */
@import "react-forminate/extras-layered.css";   /* only with a stepper field */
```

```ts
const theme = { classNames: { input: "rounded-full px-5" } };   // no unstyled here
```

### Your own components

Each component receives the props of the element it replaces (`className`, `value`, `onChange`, `aria-*`, …):

```tsx
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const theme: FormTheme = { unstyled: true, components: { input: Input, button: Button } };
```

| Component | Rendered for |
|-----------|--------------|
| `input` | text, email, number, password, date and file fields |
| `textarea` | textarea |
| `select` | select; the options arrive as `children` |
| `checkbox`, `radio` | each option of a checkbox or radio field |
| `button` | button fields and the built-in submit button |

A component that reports a value instead of an event needs a wrapper that calls `onChange` with an event-like object:

```tsx
checkbox: ({ checked, onChange, value, type, ...props }) => (
  <Checkbox
    {...props}
    checked={checked}
    onCheckedChange={(next) => onChange({ target: { checked: next === true, value } })}
  />
)
```

For a component with its own structure (e.g. a Radix or MUI select), replace the field type with `registerField` (see Custom fields).

### Data attributes

Every field's wrapper has `data-field="<type>"`, and `data-invalid` while it has an error. A multiSelect has `data-open`, its options `data-focused`; a button has `data-variant` and `data-size`.

```css
[data-invalid] label { color: #e11d48; }
```

## Custom fields

Register a component under a name and use the name as `type`. The label, description, error, visibility and validation are handled for you.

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

- `registerField(type, Component)` with a built-in name (e.g. `"select"`) replaces that type in every form. `unregisterField(type)` removes a registration.
- Give the main element `id={fieldId}` so the label and `scrollOnErrorValidation` find it, and `type="button"` to buttons.
- Read your own schema props from `props` (e.g. `props.max`) or put them in `meta`.
- A replaced `select`, `multiSelect`, `radio` or `checkbox` gets loaded options in `useField(props).dynamicOptions[fieldId]`. Their state is not shown for you; see `dynamicOptionsState`.

`useField(props)` returns:

| Key | Description |
|-----|-------------|
| `fieldId`, `fieldValue` | The id and current value |
| `setValue(fieldId, value)` | Change a value |
| `validateField(fieldId, value)` | Validate |
| `fieldErrors` | This field's error, or empty |
| `eventHandlers.htmlHandlers` | `onChange`, `onBlur`, `onFocus`, … to spread on a native control |
| `fieldParams` | Ready-made props for a native control |
| `isDisable`, `isTouched`, `hasBeenFocused` | State |
| `values`, `errors`, `dynamicOptions` | The whole form (reading them re-renders on every change) |
| `processedProps`, `formSchema` | The field's and the form's schema |

`useClassNames(props)` returns `cn(part, defaultClass?, ownClass?, hasError?)`: the classes of a part, following the theme. A theme can style your type by its name: `fields: { rating: { option: "text-amber-400" } }`.

## TypeScript

Everything is typed. The most useful types:

The snippets on this page leave types out for brevity. With `strict` on, annotate callback parameters, e.g. `(response: any)`, and cast values you index or calculate with, e.g. `values.brand as string`.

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

Field types such as `TextFieldType`, `SelectFieldType`, `CheckboxFieldType`, `InputFileType`, `ContainerFieldType` and `GroupFieldType` are exported too. A schema typed as `FormDataCollectionType` gets checked and autocompleted.

Since 1.3.0, computed `className`, `labelClassName`, `description` and `validation` need no cast. Code that reads a schema: check for `"dependsOn" in visibility` before you read it, and use `FormFieldType`, which is no longer assignable to `BaseField`. Since 1.6.0, a limit in `validation` can be a text, and a handler in `events` can be data: check `typeof handler === "function"` before you call it. Don't type stored JSON as `FormDataCollectionType`; `parseSchema` returns that type.

## Next.js and SSR

- The package carries `"use client"`, so it works in the App Router.
- Text-like fields, date, select, radio, checkbox and textarea are in the main bundle and render on the server.
- `group`, `container`, `multiSelect`, `file`, `gridview`, `content`, `button` and `spacer` load in the browser. Until they are loaded (also during hydration), they show a skeleton.
- Import the stylesheet in `app/layout.tsx` (App Router) or `pages/_app.tsx` (Pages Router).
- Validate on the server too: requests can be sent without the form.
- `parseSchema`, `stringifySchema` and `validateSchema` run only in client components, not in server components, route handlers or server actions.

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

## Recipes

### Sign-up form with password confirmation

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

### Conditional questions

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

### Country and city from an API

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

### Options that depend on another field, without an API

```ts
const models = { audi: ["A3", "A4", "Q5"], bmw: ["X1", "X3", "M3"] };

fields: [
  { fieldId: "brand", type: "select", label: "Brand", options: [{ value: "audi", label: "Audi" }, { value: "bmw", label: "BMW" }] },
  { fieldId: "model", type: "select", label: "Model", options: ({ values }) => models[values.brand] ?? [] }
]
```

### Sections with group and container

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

### A schema from your backend

A schema without functions is plain JSON, so it can be stored in a database or CMS and sent by an API. For one with functions, see "Functions in JSON" below:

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

### Functions in JSON

Since 1.6.0. `stringifySchema` stores a schema with its functions, and `parseSchema` makes a schema for `DynamicForm` of the JSON. The text of a function is never run as JavaScript: the package computes the result itself, also under a strict Content Security Policy.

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

- **`$fn` works in** computed props, `custom`, `equalTo`, `notEqualTo`, `transformResponse`, `options.submit.disabled` and `run` of an event action. `args` comes after the first argument.
- **It can use** its arguments, `const`, `let`, `if`, `switch`, loops, destructuring, spread, template strings, `?.`, `??`, the usual operators, the methods of texts, numbers, lists and dates, `Math`, `new Date()`, `Object.keys/values/entries/fromEntries/assign` and regular expressions.
- **It can't use** anything from outside, `fetch`, `window`, `async`, `throw`, `try`, `class`, `this`, `instanceof`, `delete`, bitwise operators, `JSON`, `Intl`, `Map`, `Set`, JSX, look-behind or named groups. A `pattern` with flags can't be stored.
- **`$host` names** something in your app: async functions, `onClick`, handlers in `events`, components for `as`, `icons` or `errorComponent`. For a request, prefer an action in `events`. A function in `host` may run as soon as the form is shown.
- A stored function never gets the value of a `password` field. Compare with `equalTo: "{{password}}"`.
- A rule that fails, or whose function was never parsed, makes the field invalid. Each function has a limit for its work.
- `validateSchema` takes the parsed object. Without `parseSchema` as an option it doesn't check the texts.
- `parseSchema` throws only for a text that is no JSON; other problems go to the console or to `onProblem(path, problem)`.
- `parseSchema` adds about 16 KB (gzip) to an app that uses it.

### Schemas from untrusted sources

Check a schema from a server, a user or a language model before you render it (since 1.2.0):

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

- `validateSchema(schema, { customTypes })` returns `{ severity: "error" | "warning", path, message }[]` and never throws. It finds missing or duplicate ids, unknown types and rules, invalid patterns, malformed conditions, references to missing fields, misspelled properties, tags that are not allowed, endpoints that leave your site, and a `multiStep` without steps, with a step that is no `group` or `container`, or a second one in the form. Since 1.5.0 also an unknown `initialStep`, locks that are malformed, start open by mistake or depend on their own step, and a `stepper` without steps or with unknown values. Since 1.6.0 also unknown actions, requests that would be refused, limits that are neither a number nor a date, rules that don't fit the field type and rules with more than one kind.
- More options since 1.6.0: `parseSchema` checks the texts of stored functions, `hostNames` the names in `$host`, and `allowedEndpoints` the addresses of requests in events.
- `customTypes` names your own field types and validation rules that are not registered where the check runs.
- It runs in Node without a DOM (`react` must be installed) and adds nothing to the bundle unless you import it.
- An empty list means that nothing was found, not that the schema is safe.
- Ignored in a schema: `dangerouslySetInnerHTML`, `is`, `srcDoc`, `formAction` and its like, handlers written as text, unknown attributes on layout tags, and tag names in `options.theme.components` (use a component there, or a tag name in `FormThemeProvider`).
- An option of a `radio` field takes `value`, `label`, `id`, `title`, `style`, `disabled`, `tabIndex`, `data-*` and `aria-*`; anything else is ignored.
- An option of a `checkbox` field takes `value`, `label` and `disabled`.
- **Not protected:** a form that asks for things it shouldn't (a `text` field labelled "Password" is not a `password` field), a password that a `visibility` condition probes to decide whether a request is made (set `allowedOrigins`), requests of `dynamicOptions` to your own origin, what an event sends to an address in `allowedEndpoints` (also without a click), redirects by an allowed server when only `allowedOrigins` is set, stored functions that slow the page down, everything you hand in as `host`, a `customProvider` with its own requests, `styles` and `className` that cover the page or load images, SVG images that freeze the tab (also as `data:`), slow patterns, the `form` attribute, which lets a field join and a `button` submit another form of the page, and props such as `href` that your own components use unchecked. Other malformed values can still throw: keep an error boundary around the form.

### Fill and reset a form from outside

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

### Initial values

```ts
{ fieldId: "country", type: "select", options: ["de", "fr"], _defaultValue: "de" }
{ fieldId: "tags", type: "multiSelect", options: ["a", "b", "c"], _defaultValue: ["a"] }
```

## Known limits

Work around these instead of expecting them to behave otherwise:

- `onSubmit` runs when the form is invalid too: check `isValid`.
- Values of hidden fields are submitted: remove them yourself if needed.
- `dynamicOptions` requests always carry `page` and `limit` query parameters and have no body.
- `dynamicOptions.pagination.metadataPath` is not used.
- Right after a parent field changes, a dependent `dynamicOptions` field still holds the old choice until its new options have loaded. A submit in that moment sends it, unless you set a `debounce`. Check dependent values on the server.
- Requests have no time limit. With a `debounce`, a request that never ends blocks the submit.
- All rules but `required`, `email`, `pattern` and `custom` are downloaded when they are first needed (since 1.6.0 also length, number, date, array and `equalTo`): in tests, wait for the error (`findByText`). Your own strategy has to `await` a built-in one that it calls.
- `{ type: "url" }` accepts relative URLs unless you set `requireAbsolute: true` or `allowRelative: false`.
- `file`: `uploadUrl`, `uploadHeaders`, `uploadMethod`, `presignedUrlFn`, `renameFile` and `storeLocally` are deprecated and do nothing. `storageFormat: "remoteUrl"` doesn't upload either: the value is the chosen `File` (before 1.2.1, a made-up URL). Upload in your own `onSubmit` instead.
- `select` stores its value as text, also for options with numeric values.
- `select` and `multiSelect` ignore `disabled` on an option.
- One `multiStep` per form, no steps inside steps, and code can't open a step.
- A `customProvider` that wraps `validateForm` has to pass its second argument on. Otherwise "Next" in a `multiStep` form checks the whole form.
- The built-in texts ("Submit", "Next", "Back", "Step 1 of 3", "Select an option", "Clear all", the texts for `dynamicOptions`, "The request failed. Please try again." of an event, the default validation messages) are in English. Set `requiredMessage`, rule `message`s, `placeholder`, `submit.text`, `submit.loadingText`, `options.dynamicOptionsStatus`, an `onError` with a `message` on each request, the `nextText`, `backText`, `progressText` and `lockedText` of a `multiStep`, and the `ariaLabel`, `doneText`, `errorText` and `lockedText` of a `stepper` for other languages.
- Computed props can't be async.

## Links

- Documentation: https://react-forminate.netlify.app/docs/intro
- Styling guide: https://react-forminate.netlify.app/docs/customization/custom-themes-styling
- Multi-step forms: https://react-forminate.netlify.app/docs/advanced-features/multi-step-forms
- Stepper: https://react-forminate.netlify.app/docs/advanced-features/stepper
- Stored functions: https://react-forminate.netlify.app/docs/form-schema/stored-functions
- Requests on events: https://react-forminate.netlify.app/docs/advanced-features/event-requests
- npm: https://www.npmjs.com/package/react-forminate
- Source and issues: https://github.com/panahi-projects/react-forminate
- Live examples, each with its code: https://react-forminate.netlify.app/examples
- Examples (playground): https://github.com/panahi-projects/react-forminate/tree/main/playground
- Changelog, with what to check before upgrading: https://react-forminate.netlify.app/changelog (complete: https://github.com/panahi-projects/react-forminate/blob/main/CHANGELOG.md)

This page describes react-forminate 1.6.0.
