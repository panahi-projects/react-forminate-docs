import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "stepperForm",
  options: { submit: { text: "Place order" } },
  fields: [
    // Finds the multiStep field by itself
    { fieldId: "nav", type: "stepper", ariaLabel: "Order steps" },
    {
      fieldId: "wizard",
      type: "multiStep",
      progressText: "", // The stepper replaces this line
      fields: [
        {
          fieldId: "contact",
          type: "group",
          label: "Contact",
          fields: [
            {
              fieldId: "email",
              type: "email",
              label: "Email",
              required: true,
              validation: [{ type: "email" }],
            },
          ],
        },
        {
          fieldId: "address",
          type: "group",
          label: "Address",
          fields: [
            { fieldId: "city", type: "text", label: "City", required: true },
          ],
        },
        {
          fieldId: "confirm",
          type: "group",
          label: "Confirm",
          fields: [
            {
              fieldId: "terms",
              type: "checkbox",
              label: "I accept the terms",
              required: true,
              requiredMessage: "Please accept the terms.",
            },
          ],
        },
      ],
    },
  ],
};

const App = () => {
  return (
    <DynamicForm
      formData={formSchema}
      onSubmit={(values, isValid) => {
        console.log("Values:", values);
        console.log("Is Valid:", isValid);
      }}
    />
  );
};

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "stepperForm",
  options: { submit: { text: "Place order" } },
  fields: [
    // Finds the multiStep field by itself
    { fieldId: "nav", type: "stepper", ariaLabel: "Order steps" },
    {
      fieldId: "wizard",
      type: "multiStep",
      progressText: "", // The stepper replaces this line
      fields: [
        {
          fieldId: "contact",
          type: "group",
          label: "Contact",
          fields: [
            {
              fieldId: "email",
              type: "email",
              label: "Email",
              required: true,
              validation: [{ type: "email" }],
            },
          ],
        },
        {
          fieldId: "address",
          type: "group",
          label: "Address",
          fields: [
            { fieldId: "city", type: "text", label: "City", required: true },
          ],
        },
        {
          fieldId: "confirm",
          type: "group",
          label: "Confirm",
          fields: [
            {
              fieldId: "terms",
              type: "checkbox",
              label: "I accept the terms",
              required: true,
              requiredMessage: "Please accept the terms.",
            },
          ],
        },
      ],
    },
  ],
};

const App = () => {
  return (
    <DynamicForm
      formData={formSchema}
      onSubmit={(values, isValid) => {
        console.log("Values:", values);
        console.log("Is Valid:", isValid);
      }}
    />
  );
};
`;

export const Code25 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Stepper Field"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code25;
