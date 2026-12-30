import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "multiStepForm",
  options: { submit: { text: "Create account" } },
  fields: [
    {
      fieldId: "wizard",
      type: "multiStep",
      fields: [
        {
          fieldId: "account",
          type: "group",
          label: "Account",
          fields: [
            {
              fieldId: "email",
              type: "email",
              label: "Email",
              required: true,
              validation: [{ type: "email" }],
            },
            {
              fieldId: "kind",
              type: "radio",
              label: "Who is it for?",
              options: [
                { value: "person", label: "Me" },
                { value: "company", label: "My company" },
              ],
              _defaultValue: "person",
            },
          ],
        },
        {
          // Skipped unless the condition holds
          fieldId: "company",
          type: "group",
          label: "Company",
          visibility: { dependsOn: "kind", condition: "equals", value: "company" },
          fields: [
            { fieldId: "vat", type: "text", label: "VAT number", required: true },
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
  formId: "multiStepForm",
  options: { submit: { text: "Create account" } },
  fields: [
    {
      fieldId: "wizard",
      type: "multiStep",
      fields: [
        {
          fieldId: "account",
          type: "group",
          label: "Account",
          fields: [
            {
              fieldId: "email",
              type: "email",
              label: "Email",
              required: true,
              validation: [{ type: "email" }],
            },
            {
              fieldId: "kind",
              type: "radio",
              label: "Who is it for?",
              options: [
                { value: "person", label: "Me" },
                { value: "company", label: "My company" },
              ],
              _defaultValue: "person",
            },
          ],
        },
        {
          // Skipped unless the condition holds
          fieldId: "company",
          type: "group",
          label: "Company",
          visibility: { dependsOn: "kind", condition: "equals", value: "company" },
          fields: [
            { fieldId: "vat", type: "text", label: "VAT number", required: true },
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

export const Code24 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Multi-Step Form"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code24;
