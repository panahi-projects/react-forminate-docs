import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "gridLayoutForm",
  title: "Shipping Address",
  // <!-- truncate-start -->
  options: {
    layout: {
      layoutType: "grid", // "grid" | "flex" | "block"
      layoutConfig: {
        gridTemplateColumns: "repeat(12, 1fr)", // Default: 12 columns
        columnGap: "1rem",
      },
    },
  },
  // <!-- truncate-end -->
  fields: [
    { fieldId: "firstName", type: "text", label: "First Name", gridColumn: 6 },
    { fieldId: "lastName", type: "text", label: "Last Name", gridColumn: 6 },
    { fieldId: "street", type: "text", label: "Street", gridColumn: 12 },
    { fieldId: "city", type: "text", label: "City", gridColumn: 4 },
    { fieldId: "zip", type: "text", label: "ZIP Code", gridColumn: 4 },
    { fieldId: "country", type: "text", label: "Country", gridColumn: 4 },
    {
      fieldId: "note",
      type: "text",
      label: "Delivery note (centered)",
      gridColumn: 6,
      offsetColumnStart: 3, // Empty 3 columns before the field
      offsetColumnEnd: 3, // Empty 3 columns after the field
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

const formSchema: FormDataCollectionType = {
  formId: "gridLayoutForm",
  title: "Shipping Address",
  // <!-- truncate-start -->
  options: {
    layout: {
      layoutType: "grid", // "grid" | "flex" | "block"
      layoutConfig: {
        gridTemplateColumns: "repeat(12, 1fr)", // Default: 12 columns
        columnGap: "1rem",
      },
    },
  },
  // <!-- truncate-end -->
  fields: [
    { fieldId: "firstName", type: "text", label: "First Name", gridColumn: 6 },
    { fieldId: "lastName", type: "text", label: "Last Name", gridColumn: 6 },
    { fieldId: "street", type: "text", label: "Street", gridColumn: 12 },
    { fieldId: "city", type: "text", label: "City", gridColumn: 4 },
    { fieldId: "zip", type: "text", label: "ZIP Code", gridColumn: 4 },
    { fieldId: "country", type: "text", label: "Country", gridColumn: 4 },
    {
      fieldId: "note",
      type: "text",
      label: "Delivery note (centered)",
      gridColumn: 6,
      offsetColumnStart: 3, // Empty 3 columns before the field
      offsetColumnEnd: 3, // Empty 3 columns after the field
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

export const Code20 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Grid Layout"
      defaultTab="code"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code20;
