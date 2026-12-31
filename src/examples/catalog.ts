export interface Example {
  /** The file name here and in src/pages/examples, and the last part of the URL. */
  id: string;
  title: string;
  /** Shown under the title and to search engines. */
  summary: string;
  /** Shown as the name of the file above the code. */
  file: string;
  /** Forms whose values are shown while the visitor types. */
  forms: string[];
  docs: { label: string; to: string }[];
}

export const overview: Example = {
  id: "event-registration",
  title: "React form examples",
  summary:
    "Working forms made with react-forminate, each with the code that runs it. Fill in this one, or pick a topic: fields, conditions, options from an API, styling.",
  file: "RegistrationForm.tsx",
  forms: ["event-registration"],
  docs: [{ label: "Basic usage", to: "/docs/getting-started/basic-usage" }],
};

export const groups: { title: string; examples: Example[] }[] = [
  {
    title: "Fields",
    examples: [
      {
        id: "text-inputs",
        title: "Text, number and date inputs",
        summary:
          "A profile form with text, email, phone, web address, number, date and textarea fields, laid out in two columns, each with its own rules.",
        file: "ProfileForm.tsx",
        forms: ["profile"],
        docs: [
          { label: "Input field", to: "/docs/built-in-fields/input-field" },
          { label: "Date field", to: "/docs/built-in-fields/datepicker-field" },
        ],
      },
      {
        id: "selection",
        title: "Selects, radios and checkboxes",
        summary:
          "Five ways to let people choose: a select, a searchable multi-select, radio buttons, a group of checkboxes and a single yes or no.",
        file: "WorkshopForm.tsx",
        forms: ["workshop"],
        docs: [
          { label: "Select field", to: "/docs/built-in-fields/select-field" },
          { label: "MultiSelect field", to: "/docs/built-in-fields/multiselect-field" },
          { label: "Radio field", to: "/docs/built-in-fields/radio-field" },
          { label: "Checkbox field", to: "/docs/built-in-fields/checkbox-field" },
        ],
      },
      {
        id: "file-uploads",
        title: "File uploads",
        summary:
          "Three file fields that store what you pick as base64 text, as a description or as a File. The files stay in your browser: nothing is sent.",
        file: "UploadForm.tsx",
        forms: ["files"],
        docs: [{ label: "File field", to: "/docs/built-in-fields/file-uploader" }],
      },
      {
        id: "layout",
        title: "Columns, groups and spacing",
        summary:
          "Structure a longer form with groups, boxes that have their own columns, text between the fields, empty space and centered fields.",
        file: "DeliveryForm.tsx",
        forms: ["delivery"],
        docs: [
          { label: "Grid layout", to: "/docs/advanced-features/grid-layout" },
          { label: "Group", to: "/docs/built-in-fields/group" },
          { label: "Container", to: "/docs/built-in-fields/container" },
        ],
      },
    ],
  },
  {
    title: "Logic",
    examples: [
      {
        id: "validation",
        title: "Validation rules",
        summary:
          "A sign-up form with ready-made rules, your own messages, an asynchronous check and a password to repeat. Try the username “admin”.",
        file: "SignUpForm.tsx",
        forms: ["sign-up"],
        docs: [{ label: "Form validation", to: "/docs/form-schema/form-validation" }],
      },
      {
        id: "conditional-fields",
        title: "Conditional fields",
        summary:
          "Fields that appear, unlock or change their label depending on earlier answers, with a condition in the schema or a small function.",
        file: "CareerForm.tsx",
        forms: ["career"],
        docs: [
          { label: "Conditional fields", to: "/docs/advanced-features/conditional-fields" },
          { label: "Functional props", to: "/docs/advanced-features/functional-props" },
        ],
      },
      {
        id: "combined-conditions",
        title: "Combined conditions",
        summary:
          "Join conditions with and, or and not to show, require or disable a field, and to keep the submit button off until the terms are accepted.",
        file: "AccountForm.tsx",
        forms: ["account"],
        docs: [
          {
            label: "Combining conditions",
            to: "/docs/advanced-features/conditional-fields#combining-conditions",
          },
          { label: "Custom submit", to: "/docs/advanced-features/custom-submit" },
        ],
      },
      {
        id: "multi-step",
        title: "Multi-step form",
        summary:
          "One form in steps: each step is checked before the next one opens, one step only shows up for companies, and a header above follows along.",
        file: "OpenShopForm.tsx",
        forms: ["open-shop"],
        docs: [
          { label: "Multi-step forms", to: "/docs/advanced-features/multi-step-forms" },
        ],
      },
      {
        id: "stepper",
        title: "Stepper and locked step",
        summary:
          "The steps of a trip request at a glance, each one a click away. Switch between the looks, and approve the trip to unlock the booking.",
        file: "TripRequestForm.tsx",
        forms: ["trip-request"],
        docs: [
          { label: "Stepper", to: "/docs/advanced-features/stepper" },
          {
            label: "Locked steps",
            to: "/docs/advanced-features/multi-step-forms#locked-steps",
          },
        ],
      },
    ],
  },
  {
    title: "Options from an API",
    examples: [
      {
        id: "dynamic-options",
        title: "Options loaded from an API",
        summary:
          "A country select, a city select that loads again for each country, and a grid of cards to pick a plan from, all filled by requests.",
        file: "SubscriptionForm.tsx",
        forms: ["subscription"],
        docs: [
          { label: "Dynamic options", to: "/docs/advanced-features/dynamic-options" },
          { label: "GridView field", to: "/docs/built-in-fields/tutorial-gridview-field/usage" },
        ],
      },
      {
        id: "option-states",
        title: "Loading, empty and failed options",
        summary:
          "What a field says while its options load, when there are none and when the request fails, with your own texts and a button to try again.",
        file: "TeamForm.tsx",
        forms: ["teams"],
        docs: [
          {
            label: "Loading, empty and failed states",
            to: "/docs/advanced-features/dynamic-options#loading-empty-and-failed-states",
          },
        ],
      },
    ],
  },
  {
    title: "Schemas from a server",
    examples: [
      {
        id: "stored-form",
        title: "Form stored as JSON",
        summary:
          "A return form that is only data: its rules and labels are functions stored as text, and a click asks the server for the order.",
        file: "ReturnForm.tsx",
        forms: ["return-request"],
        docs: [
          { label: "Stored functions", to: "/docs/form-schema/stored-functions" },
          { label: "Requests on events", to: "/docs/advanced-features/event-requests" },
        ],
      },
    ],
  },
  {
    title: "Control from your code",
    examples: [
      {
        id: "external-control",
        title: "Buttons and outside control",
        summary:
          "Send and reset buttons in the schema, and a toolbar outside the form that reads, fills, checks and clears it through hooks.",
        file: "ContactForm.tsx",
        forms: [],
        docs: [
          { label: "Form hooks", to: "/docs/advanced-features/form-hooks" },
          { label: "Button field", to: "/docs/built-in-fields/button-field" },
        ],
      },
      {
        id: "multiple-forms",
        title: "Several forms on one page",
        summary:
          "A billing and a shipping form that work together: copy the values from one to the other, then check both with a single button.",
        file: "CheckoutForms.tsx",
        forms: [],
        docs: [
          {
            label: "Working with several forms",
            to: "/docs/advanced-features/form-hooks#working-with-several-forms",
          },
        ],
      },
      {
        id: "custom-field",
        title: "Your own field, rule and error",
        summary:
          "Add what the library doesn't have: a star rating as a new field type, a validation rule for IBANs and your own error message.",
        file: "FeedbackForm.tsx",
        forms: ["feedback"],
        docs: [
          { label: "Adding a custom field", to: "/docs/customization/adding-custom-field" },
          {
            label: "Custom validation strategies",
            to: "/docs/form-schema/form-validation#custom-validation-strategies",
          },
        ],
      },
    ],
  },
  {
    title: "Styling",
    examples: [
      {
        id: "design-tokens",
        title: "Your colors with design tokens",
        summary:
          "Keep the default look and change its colors, corners and focus ring with CSS variables. Switch between two looks of the same form.",
        file: "NewsletterForm.tsx",
        forms: ["newsletter"],
        docs: [
          { label: "Design tokens", to: "/docs/customization/custom-themes-styling#-design-tokens" },
        ],
      },
      {
        id: "tailwind-theme",
        title: "Tailwind CSS theme",
        summary:
          "Leave the default styles out and give every part of the form your own Tailwind classes, once, in a theme that all your forms can share.",
        file: "BookingForm.tsx",
        forms: ["booking"],
        docs: [
          {
            label: "A theme with your own classes",
            to: "/docs/customization/custom-themes-styling#-a-theme-with-your-own-classes",
          },
        ],
      },
    ],
  },
];

export const examples = groups.flatMap((group) => group.examples);
