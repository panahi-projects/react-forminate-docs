import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "buttonFieldForm",
  title: "Newsletter",
  options: {
    submit: { visible: false }, // Hide the default submit button
  },
  fields: [
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
    },
    // <!-- truncate-start -->
    {
      fieldId: "subscribe",
      type: "button",
      text: "Subscribe",
      buttonType: "submit", // Validates the form, then submits it
      onClick: (event, values, isValid) => {
        console.log("Subscribe clicked:", values, "Is Valid:", isValid);
      },
    },
    {
      fieldId: "clear",
      type: "button",
      text: "Clear",
      buttonType: "reset", // Resets values, errors and touched state
      onClick: () => console.log("Form was reset"),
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
  formId: "buttonFieldForm",
  title: "Newsletter",
  options: {
    submit: { visible: false }, // Hide the default submit button
  },
  fields: [
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
    },
    // <!-- truncate-start -->
    {
      fieldId: "subscribe",
      type: "button",
      text: "Subscribe",
      buttonType: "submit", // Validates the form, then submits it
      onClick: (event, values, isValid) => {
        console.log("Subscribe clicked:", values, "Is Valid:", isValid);
      },
    },
    {
      fieldId: "clear",
      type: "button",
      text: "Clear",
      buttonType: "reset", // Resets values, errors and touched state
      onClick: () => console.log("Form was reset"),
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

export const Code19 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Button Field"
      defaultTab="code"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code19;
