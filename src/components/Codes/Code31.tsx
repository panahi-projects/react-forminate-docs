import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "tripForm",
  fields: [
    { fieldId: "start", type: "date", label: "From", _defaultValue: "2027-05-10" },
    {
      fieldId: "end",
      type: "date",
      label: "To",
      _defaultValue: "2027-05-14",
      validation: [
        { minDate: "{{start}}", message: "Must not be before the start." },
      ],
    },
    {
      fieldId: "country",
      type: "select",
      label: "Country",
      options: ["DE", "FR", "IE"],
      _defaultValue: "DE",
    },
    {
      fieldId: "zip",
      type: "text",
      label: "Postal code",
      validation: [
        {
          pattern: "^\\d{5}$",
          message: "5 digits, please.",
          when: { dependsOn: "country", condition: "in", value: ["DE", "FR"] },
        },
      ],
    },
    {
      fieldId: "budget",
      type: "number",
      label: "Budget, in steps of 50",
      _defaultValue: 500,
      validation: [{ multipleOf: 50, message: "Use steps of 50." }],
    },
    {
      fieldId: "hotel",
      type: "number",
      label: "Of that, for the hotel",
      validation: [
        { integer: true, message: "No cents, please." },
        {
          custom: (value, { budget }) => Number(value) <= budget,
          dependsOn: ["budget"],
          message: "That is more than your budget.",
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
  formId: "tripForm",
  fields: [
    { fieldId: "start", type: "date", label: "From", _defaultValue: "2027-05-10" },
    {
      fieldId: "end",
      type: "date",
      label: "To",
      _defaultValue: "2027-05-14",
      validation: [
        { minDate: "{{start}}", message: "Must not be before the start." },
      ],
    },
    {
      fieldId: "country",
      type: "select",
      label: "Country",
      options: ["DE", "FR", "IE"],
      _defaultValue: "DE",
    },
    {
      fieldId: "zip",
      type: "text",
      label: "Postal code",
      validation: [
        {
          pattern: "^\\\\d{5}$",
          message: "5 digits, please.",
          when: { dependsOn: "country", condition: "in", value: ["DE", "FR"] },
        },
      ],
    },
    {
      fieldId: "budget",
      type: "number",
      label: "Budget, in steps of 50",
      _defaultValue: 500,
      validation: [{ multipleOf: 50, message: "Use steps of 50." }],
    },
    {
      fieldId: "hotel",
      type: "number",
      label: "Of that, for the hotel",
      validation: [
        { integer: true, message: "No cents, please." },
        {
          custom: (value, { budget }) => Number(value) <= budget,
          dependsOn: ["budget"],
          message: "That is more than your budget.",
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

export const Code31 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Rules That Use Other Fields"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code31;
