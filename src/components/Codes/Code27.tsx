import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "verticalStepperForm",
  fields: [
    {
      fieldId: "row",
      type: "container",
      as: "div",
      styles: { display: "flex", flexWrap: "wrap", gap: "1rem 2rem" },
      // The elements around the two fields share the row, or wrap
      itemsParentAttributes: {
        nav: { style: { flex: "1 1 10rem" } },
        wizard: { style: { flex: "3 1 16rem" } },
      },
      fields: [
        { fieldId: "nav", type: "stepper", orientation: "vertical" },
        {
          fieldId: "wizard",
          type: "multiStep",
          progressText: "",
          fields: [
            {
              fieldId: "job",
              type: "group",
              label: "Job",
              fields: [
                {
                  fieldId: "title",
                  type: "text",
                  label: "Job title",
                  required: true,
                },
              ],
            },
            {
              fieldId: "experience",
              type: "group",
              label: "Experience",
              fields: [
                { fieldId: "years", type: "number", label: "Years of work" },
              ],
            },
            {
              fieldId: "letter",
              type: "group",
              label: "Letter",
              fields: [
                { fieldId: "text", type: "textarea", label: "Your letter" },
              ],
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
  formId: "verticalStepperForm",
  fields: [
    {
      fieldId: "row",
      type: "container",
      as: "div",
      styles: { display: "flex", flexWrap: "wrap", gap: "1rem 2rem" },
      // The elements around the two fields share the row, or wrap
      itemsParentAttributes: {
        nav: { style: { flex: "1 1 10rem" } },
        wizard: { style: { flex: "3 1 16rem" } },
      },
      fields: [
        { fieldId: "nav", type: "stepper", orientation: "vertical" },
        {
          fieldId: "wizard",
          type: "multiStep",
          progressText: "",
          fields: [
            {
              fieldId: "job",
              type: "group",
              label: "Job",
              fields: [
                {
                  fieldId: "title",
                  type: "text",
                  label: "Job title",
                  required: true,
                },
              ],
            },
            {
              fieldId: "experience",
              type: "group",
              label: "Experience",
              fields: [
                { fieldId: "years", type: "number", label: "Years of work" },
              ],
            },
            {
              fieldId: "letter",
              type: "group",
              label: "Letter",
              fields: [
                { fieldId: "text", type: "textarea", label: "Your letter" },
              ],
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

export const Code27 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Vertical Stepper"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code27;
