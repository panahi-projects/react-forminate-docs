import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "multiSelectForm",
  title: "Developer Profile",
  fields: [
    // <!-- truncate-start -->
    {
      fieldId: "skills",
      type: "multiSelect",
      label: "Skills",
      placeholder: "Pick your skills",
      showClearAll: true, // Shows a "Clear all" button when something is selected
      debounceSearch: 200, // Search box debounce in ms (default: 300)
      required: true,
      options: [
        { value: "react", label: "React" },
        { value: "typescript", label: "TypeScript" },
        { value: "node", label: "Node.js" },
        { value: "graphql", label: "GraphQL" },
        { value: "css", label: "CSS / Tailwind" },
        { value: "testing", label: "Testing" },
      ],
      validation: [{ minItems: 2, message: "Select at least 2 skills" }],
    },
    // <!-- truncate-end -->
  ],
};

const App = () => {
  const handleSubmit = (values: any, isValid: boolean) => {
    console.log("Form Data:", values, "Is Valid:", isValid);
  };
  return <DynamicForm formData={formSchema} onSubmit={handleSubmit} />;
};

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "multiSelectForm",
  title: "Developer Profile",
  fields: [
    // <!-- truncate-start -->
    {
      fieldId: "skills",
      type: "multiSelect",
      label: "Skills",
      placeholder: "Pick your skills",
      showClearAll: true, // Shows a "Clear all" button when something is selected
      debounceSearch: 200, // Search box debounce in ms (default: 300)
      required: true,
      options: [
        { value: "react", label: "React" },
        { value: "typescript", label: "TypeScript" },
        { value: "node", label: "Node.js" },
        { value: "graphql", label: "GraphQL" },
        { value: "css", label: "CSS / Tailwind" },
        { value: "testing", label: "Testing" },
      ],
      validation: [{ minItems: 2, message: "Select at least 2 skills" }],
    },
    // <!-- truncate-end -->
  ],
};

const App = () => {
  const handleSubmit = (values: any, isValid: boolean) => {
    console.log("Form Data:", values, "Is Valid:", isValid);
  };
  return <DynamicForm formData={formSchema} onSubmit={handleSubmit} />;
};
`;

export const Code18 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="MultiSelect Field"
      defaultTab="code"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code18;
