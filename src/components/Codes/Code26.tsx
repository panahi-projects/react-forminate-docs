import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "stepperVariantsForm",
  fields: [
    { fieldId: "numbers", type: "stepper", variant: "numbers", allow: "any" },
    { fieldId: "dots", type: "stepper", variant: "dots", allow: "any" },
    { fieldId: "bar", type: "stepper", variant: "bar", allow: "any" },
    { fieldId: "tabs", type: "stepper", variant: "tabs", allow: "any" },
    {
      fieldId: "wizard",
      type: "multiStep",
      fields: [
        {
          fieldId: "profile",
          type: "group",
          label: "Profile",
          fields: [
            { fieldId: "name", type: "text", label: "Name", required: true },
          ],
        },
        {
          fieldId: "team",
          type: "group",
          label: "Team",
          fields: [{ fieldId: "teamName", type: "text", label: "Team name" }],
        },
        {
          fieldId: "done",
          type: "group",
          label: "Finish",
          fields: [{ fieldId: "note", type: "textarea", label: "Note" }],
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
  formId: "stepperVariantsForm",
  fields: [
    { fieldId: "numbers", type: "stepper", variant: "numbers", allow: "any" },
    { fieldId: "dots", type: "stepper", variant: "dots", allow: "any" },
    { fieldId: "bar", type: "stepper", variant: "bar", allow: "any" },
    { fieldId: "tabs", type: "stepper", variant: "tabs", allow: "any" },
    {
      fieldId: "wizard",
      type: "multiStep",
      fields: [
        {
          fieldId: "profile",
          type: "group",
          label: "Profile",
          fields: [
            { fieldId: "name", type: "text", label: "Name", required: true },
          ],
        },
        {
          fieldId: "team",
          type: "group",
          label: "Team",
          fields: [{ fieldId: "teamName", type: "text", label: "Team name" }],
        },
        {
          fieldId: "done",
          type: "group",
          label: "Finish",
          fields: [{ fieldId: "note", type: "textarea", label: "Note" }],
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

export const Code26 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Stepper Variants"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code26;
