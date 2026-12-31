# Changelog

Changes to the react-forminate documentation site.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Library changes are listed in the library repo's `CHANGELOG.md`.

## [Unreleased]

### Examples page

- **New page, "Examples"** (`/examples`), in English and Persian, in the navbar: 16 live forms, each next to the code that runs it, with the values it stores and what `onSubmit` receives. They cover text and choice fields, files, layout, validation, conditions, options from an API and their loading, empty and failed states, outside control, several forms, custom fields, design tokens and a Tailwind CSS theme. Every example has its own address, such as `/examples/validation`.
- `llms.txt` and the AI page link to it.

### react-forminate 1.6.0

In English and Persian. The live demos need 1.6.0.

- **New page, "Stored Functions"**, with a live demo whose JSON can be edited: `stringifySchema`, `parseSchema`, `$fn`, `$host`, what can't be stored, checking with `validateSchema`, safety and its limits, Next.js.
- **New page, "Requests on Events"**, with a live demo: `allowedEndpoints`, the actions, the request, placeholders, `onRequest`, what changes for `dynamicOptions`, safety rules and what stays open.
- **Form Validation:** new section "Rules That Use Other Fields", with a live demo, and "Rules That Load on Demand".
- **Content, MultiSelect, File:** images and icons, with a live demo on the Content page, and which previews of files are loaded.
- **New example, "Form stored as JSON"** (`/examples/stored-form`), with orders in `static/demo-api`.
- **Untrusted Schemas, Next.js, TypeScript, Global options, Dynamic options, Custom Submit, Custom field, Button field, Event handlers, Conditional fields, Functional props, Themes:** the new props, checks, types and the styling part `eventMessage`.
- **AI page and `llms.txt`:** now describe 1.6.0, with the same changes.
- **Changelog page:** an entry for 1.6.0, with a placeholder date.

### react-forminate 1.5.0

In English and Persian. The live demos run 1.5.0.

- **New page, "Stepper"**, with live demos: the stylesheet it needs, connecting it to the steps, the four variants, its position and direction, `allow`, the texts, styling with CSS variables, parts and `data-state`, and accessibility.
- **Multi-Step Forms:** new sections "Locked Steps", with a live demo, and "The First Step".
- **New example, "Stepper and locked step"** (`/examples/stepper`), with buttons to switch the look and to open the lock.
- **Installation, Themes, Untrusted Schemas, TypeScript, Field types, Button field, Functional props:** `extras.css` and `extras-layered.css`, the new styling parts, the new `validateSchema` checks, `StepperFieldType` and `stepLocked`.
- **AI page and `llms.txt`:** now describe 1.5.0, with the same changes.
- **Changelog page:** an entry for 1.5.0.

### react-forminate 1.4.0

In English and Persian. The live demos run 1.4.0.

- **New page, "Multi-Step Forms"**, with a live demo: the schema, the rules of "Next" and "Back", conditional and disabled steps, the final submit, the texts, `onStepChange` with a header outside the form, accessibility, styling and the limits.
- **New example, "Multi-step form"** (`/examples/multi-step`).
- **Hooks & Form Actions:** `validateForm` with a list of fields.
- **Custom Submit, Button field, Global options:** what happens when a value changes while a slow rule runs, and when `scrollOnErrorValidation` scrolls.
- **Checkbox, Radio:** `disabled` on a single option.
- **Themes, Untrusted Schemas, TypeScript, Field types:** the parts `stepProgress` and `stepNav`, the new `validateSchema` checks and `MultiStepFieldType`.
- **AI page and `llms.txt`:** now describe 1.4.0, with the same changes.
- **Changelog page:** the entry for 1.4.0 replaces the one for its beta.

### Changelog page, version and dates

- **New page, "Changelog"** (`/changelog`), in English and Persian, in the navbar: what each stable release of react-forminate since 1.1.0 added, changed and fixed, and what to check before upgrading. `llms.txt` and the AI page link to it.
- **The latest stable version** is shown next to the site's name and links to that page. It is read from the installed package at build time.
- **Dates:** every docs page, blog post, the AI page and the changelog say when they were last updated, and the footer says when the site was. Persian pages now use the Persian calendar, also for the dates of blog posts.

### react-forminate 1.3.1

In English and Persian. The live demos run 1.3.1.

- **Changelog page:** an entry for 1.3.1.
- **Functional Props:** new section, "When a Function Throws".
- **Dynamic Options:** an outdated answer is ignored when the parent field changes during a request.
- **Custom Submit, Button field:** a button with `buttonType: "submit"` is disabled while `options.submit.disabled` holds.
- **AI page:** now describes 1.3.1, with the same changes.

### react-forminate 1.3.0

In English and Persian. The live demos run 1.3.0.

- **Conditional Fields:** `and`, `or` and `not`; conditions in `disabled`, `required` and `options.submit.disabled`; fields without a value; several fields in `dependsOn`; what a malformed condition does.
- **Custom Submit:** `options.submit.disabled` and `loadingText`.
- **Dynamic Options:** `radio` and `checkbox`; the loading, empty and failed states with their texts, theme parts and `dynamicOptionsState`; `debounce`, and what a submit waits for.
- **Skeleton Loading:** the class `.rf-skeleton` in place of `.react-loading-skeleton`.
- The pages on the form schema, common properties, validation, untrusted schemas, functional props, hooks, themes, custom fields, TypeScript types, installation and the radio, checkbox, select, button and GridView fields describe the same changes.
- **AI page:** now describes 1.3.0 (it still said 1.2.0), with new parts on combined conditions, option states and debounce.

### react-forminate 1.2.1

- **File upload page corrected**, in English and Persian: it described uploading to a server, signed URLs and chunked uploads, which the library never did. It now shows how to send the files from `onSubmit`. The AI page says the same.
- New sections on double submits and on file previews.
- The pages on validation, functional props, event handlers, skeletons and untrusted schemas, and the AI page, describe the changes in 1.2.1.

### react-forminate 1.2.0

- **New page, "Schemas From Untrusted Sources"**, in English and Persian: `validateSchema`, `allowedOrigins`, the tags that `as` accepts, and what is not protected.
- The pages for dynamic options, the form schema, `container`, `group`, `content` and overriding components, and the AI page, describe the same changes.
- Two examples (conditional fields, functional props) used a field that their form didn't have.

### Blog

- **New post, "Which React Form Library Should You Use?"**, in English and Persian: React-Forminate, React Hook Form and Formik compared with the library's benchmark, when each one fits, and how to render a form that your server sends as JSON. Its bar charts (`src/components/Benchmark`) are plain HTML and work without JavaScript.

### Search engines and AI agents

- **Changed URLs:** the field pages moved from `/docs/built-in-Fields/…` to `/docs/built-in-fields/…` (also under `/fa`). Netlify already redirected the old address to the new one, while the page and the sitemap still named the old one. Old links keep working on Netlify.
- **Titles and descriptions:** every page has its own description in its own language, and the field, GridView and other pages with one-word titles have a clear one. Menus and headings are unchanged. `llms.txt` shows the new texts.
- **`robots.txt`** lists the English and Persian sitemaps, and the sitemaps show when a page last changed.
- **Removed:** the template page `/markdown-page` and the empty blog post `/blog/index`. They redirect, and `/docs` now opens the introduction.
- The blog's tag, archive and author lists are no longer offered to search engines.
- The home page describes the site and the library as structured data. The code samples' data is valid now, and their hidden text for search engines is gone.
- Persian link previews say they are Persian. "Edit this page" in the blog opens this repo.
- Fonts load without holding up the stylesheet, and browsers keep files with a hashed name.

### GitHub Pages

- Every push to `main` now deploys to GitHub Pages as well as Netlify.
- Fixed links that broke when the site is served from a subpath.

### New landing page

- **Live editor:** change the schema of a sign-up form and the form next to it follows. It has its own syntax theme, keeps the last working form while the code has a mistake, says what is wrong, and shows what `onSubmit` receives.
- **Animated background:** the parts of a form (inputs, checkboxes, radios, braces) drift and link up. It stops off screen and in hidden tabs, and doesn't move for visitors who prefer reduced motion.
- New layout in both themes and both languages, with the install command to copy. The browser tab says what the library does instead of "Hello from React-Forminate".
- **Fixed:** the GitHub icon in the navbar was tiny on the published site. The CSS minifier had reordered two rules.

### react-forminate 1.1.1

The pages and the AI page, in English and Persian, describe **1.1.1**, and the live demos run it.

- **AI page:** the fixed bugs left the known limits; new values for `number`, `radio`, `checkbox` and `file`.
- **Dynamic Options:** what happens when a request fails, encoded values, `baseUrl`.
- **GridView:** `dependsOn`, `disabled`, `events` and `startPage` work.
- **File, MultiSelect, Button:** `onUpload`, `onRemove`, `onError`; `debounceSearch` has no default delay (the page said 300 ms); icon and variant props.

### Persian, light theme, new navbar

- **Persian (`/fa`)**, right to left, chosen with the En / Fa menu; English is the default. Interface, home page, all published docs, the AI page and the blog are translated. Code, `/llms.txt`, `/llms-full.txt` and the live demos stay in English.
- **Light theme** with a toggle in the navbar; dark stays the default. Live demos are dark in both themes.
- **Navbar:** blurred bar, clearer active link, GitHub as an icon (it was drawn under its text).

### Fixed

- Headings are large again and links are visible on every page. The build had no Tailwind step, so `@import "tailwindcss"` in `custom.css` reached the CSS minifier unprocessed and its reset ended up overriding the site's styles. The demos still get Tailwind from the CDN script.
- Light mode uses a darker green for links and buttons; the logo's lime was unreadable on white. Dark mode, the home page and the footer keep the lime.

### AI page

- **New page `/ai`, linked as "AI" in the navbar:** a cheat sheet of the whole library for AI coding agents and people. It has a prompt to paste into an agent, rules of thumb, every field type and prop, validation, conditional fields, dynamic options, styling, hooks, custom fields, recipes and known limits, and a button that copies it as Markdown.
- **`/llms-full.txt`** (the same cheat sheet as Markdown) and **`/llms.txt`** (an index of all pages, see [llmstxt.org](https://llmstxt.org)) are written by the build.

### New logo

- The navbar, the browser tab, the introduction page and the link preview show the new React-Forminate logo.

### react-forminate 1.1.0

The pages describe **1.1.0**, and the live demos run it.

- **New pages** (they were drafts with GridView text):
  - **Customization → Custom Themes / Styling:** design tokens, themes, `unstyled`, `layered.css`, and examples for Tailwind CSS, Bootstrap and CSS Modules;
  - **Customization → Overriding Components**, with shadcn/ui and Material UI;
  - **Customization → Adding a Custom Field**, with `useClassNames`;
  - **Deployment → Using With Next.js**;
  - **TypeScript Support → Schema Type Definitions**.
- **Installation:** `react-forminate/styles.css` and `layered.css`.
- **Form Schema Structure, Common Field Properties, Custom Submit:** `theme`, `classNames`, and `submit.className`/`styles`.
- **Functional Props:** `dependsOn` is optional; dependent options.
- **Checkbox:** real boolean values.
- **Skeleton Loading:** which fields load on demand.
- **GridView:** the "Known issues" warning is gone; the limits that remain are marked "yet".
- **Removed, because the library never supported it:** the `empty`/`not_empty` conditions, `disabled` with a `condition`, and async functional props.

### Changed

- **Library version.** The live demos now run `react-forminate` **1.1.0-beta.15**; before, the lockfile pinned beta.8.
  - The default library styles are now loaded with `customCss` in `docusaurus.config.ts`. Since 1.1.0-beta.10 they ship as a separate CSS file.
  - `Code13` uses the renamed `submit.visible` option.
- **Getting Started → Installation:** a new "🎨 Import the Default Styles" step.
- **Form Schema Structure** (`global-options`):
  - a full `FormOptions` reference: `validateFieldsOnBlur`, `scrollOnErrorValidation`, `submit`, `loading`, `skeleton` and `layout`;
  - the `DynamicForm` props, including `isLoading`;
  - a new live demo, `Code21`.
- **Common Field Properties:** `disableDefaultStyling`, error and description customisation, grid placement props, and ARIA props.
- **Form Validation:** the `email`, `url`, `password` and `equalTo` rules.
- **Field pages:**
  - **Field types:** now lists MultiSelect, Button and Content.
  - **Select:** `isMulti` replaced by `multiSelect`.
  - **Radio:** documents `innerItemsClassName` and `innerItemsStyles`.
  - **Container:** `as` can be a custom component.
- **Skeleton Loading:** rewritten to the real API: `options.skeleton`, `options.loading` and `isLoading`.
- **Custom Submit:** rewritten to the real API: `options.submit`, the `button` field, and an outside button through `FormProvider`/`useForm`.
- **Blog** ("Less Code, More Power"): every code-reduction claim now matches the measured line counts (RHF 146, Formik 149, react-forminate 83, about 43% fewer).
- **Category descriptions:** the Docusaurus template text was replaced.
- **README:** the file tree no longer lists the removed files.

### Added

- Built-in Fields pages:
  - **MultiSelect**, with the `Code18` demo;
  - **Button**, with the `Code19` demo;
  - **Content**;
  - **Spacer**.
- Advanced Features pages:
  - **Grid Layout**, with the `Code20` demo;
  - **Hooks & Form Actions**, with the `Code22` demo using `FormRegistryProvider`.
- **GridView** pages are now published (they were drafts). They come right after MultiSelect in the sidebar and carry a "Known issues in 1.1.0-beta.15" warning.
- A text colour for MultiSelect tags, so they're readable on the dark theme.

### Removed

- Documented options that don't exist:
  - `isMulti`;
  - the `DynamicForm` `skeleton`/`showSkeletonLoading` props and field-level skeletons;
  - `submitDetails`;
  - the select options `pagination.pageSize` and `debounce`.
- The `docs/api-props/` pages, which duplicated `docs/deployment/`.
- The four Docusaurus template blog posts and their template tags.
- The unused `src/components/Examples/`, which broke `tsc`.

### Fixed

- **Select dynamic-options examples.** Readers who copied them got no data:
  - `params: { countryId: "{{country}}" }` sent nothing; `params` maps a query key to a fieldId (`countryId: "country"`).
  - The basic fetch example lacked `fetchOnInit: true`, so it never fetched.
  - The pagination and cache sections now describe what the library actually does.
- **GridView pages:** claims that are false on beta.15 were corrected or flagged: `dependsOn` refetch, `{{}}` in `params`, the `onCustom*` handlers, `disabled`, `metadataPath` and `startPage`.
- **Field types table:** Spacer lists `height`/`width` instead of `size`.
