import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const extraFields = Array.from({ length: 6 }, (_, index) => ({
  fieldId: `note${index + 1}`,
  type: "text",
  label: `Optional note ${index + 1}`,
}));

const formSchema: FormDataCollectionType = {
  formId: "scrollOnErrorForm",
  title: "Long Form",
  // <!-- truncate-start -->
  options: {
    scrollOnErrorValidation: true, // Scroll to the first invalid field on submit
  },
  // <!-- truncate-end -->
  fields: [
    ...extraFields,
    {
      fieldId: "phone",
      type: "tel",
      label: "Phone Number",
      required: true,
    },
  ],
};

const App = () => {
  const handleSubmit = (values: any, isValid: boolean) => {
    console.log("Form Data:", values, "Is Valid:", isValid);
  };
  return <DynamicForm formData={formSchema} onSubmit={handleSubmit} />;
};

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const extraFields = Array.from({ length: 6 }, (_, index) => ({
  fieldId: \`note\${index + 1}\`,
  type: "text",
  label: \`Optional note \${index + 1}\`,
}));

const formSchema: FormDataCollectionType = {
  formId: "scrollOnErrorForm",
  title: "Long Form",
  // <!-- truncate-start -->
  options: {
    scrollOnErrorValidation: true, // Scroll to the first invalid field on submit
  },
  // <!-- truncate-end -->
  fields: [
    ...extraFields,
    {
      fieldId: "phone",
      type: "tel",
      label: "Phone Number",
      required: true,
    },
  ],
};

const App = () => {
  const handleSubmit = (values: any, isValid: boolean) => {
    console.log("Form Data:", values, "Is Valid:", isValid);
  };
  return <DynamicForm formData={formSchema} onSubmit={handleSubmit} />;
};
`;

export const Code21 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Scroll To First Error"
      defaultTab="code"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code21;
