import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

// The benchmark's job application form: benchmark/src/forms/conditional/forminate.tsx
const formData: FormDataCollectionType = {
  formId: "conditional",
  fields: [
    {
      fieldId: "fullName",
      type: "text",
      label: "Full name",
      required: true,
      requiredMessage: "Full name is required",
      validation: [
        { minLength: 2, message: "Full name must be at least 2 characters" },
      ],
    },
    {
      fieldId: "employmentStatus",
      type: "radio",
      label: "Employment status",
      options: [
        { value: "employed", label: "Employed" },
        { value: "self-employed", label: "Self-employed" },
        { value: "student", label: "Student" },
        { value: "unemployed", label: "Unemployed" },
      ],
      required: true,
      requiredMessage: "Please select your employment status",
    },
    {
      fieldId: "companyName",
      type: "text",
      label: "Company name",
      required: true,
      requiredMessage: "Company name is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "employed",
      },
    },
    {
      fieldId: "jobTitle",
      type: "text",
      label: "Job title",
      required: true,
      requiredMessage: "Job title is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "employed",
      },
    },
    {
      fieldId: "university",
      type: "text",
      label: "University",
      required: true,
      requiredMessage: "University is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "student",
      },
    },
    {
      fieldId: "portfolioUrl",
      type: "url",
      label: "Portfolio URL",
      validation: [
        { type: "url", requireAbsolute: true, message: "Enter a valid URL" },
      ],
    },
  ],
};

function ConditionalForm() {
  return (
    <DynamicForm
      formData={formData}
      onSubmit={(values, isValid) => {
        if (isValid) console.log("Form Data:", values);
      }}
    />
  );
}

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "conditional",
  fields: [
    {
      fieldId: "fullName",
      type: "text",
      label: "Full name",
      required: true,
      requiredMessage: "Full name is required",
      validation: [
        { minLength: 2, message: "Full name must be at least 2 characters" },
      ],
    },
    {
      fieldId: "employmentStatus",
      type: "radio",
      label: "Employment status",
      options: [
        { value: "employed", label: "Employed" },
        { value: "self-employed", label: "Self-employed" },
        { value: "student", label: "Student" },
        { value: "unemployed", label: "Unemployed" },
      ],
      required: true,
      requiredMessage: "Please select your employment status",
    },
    {
      fieldId: "companyName",
      type: "text",
      label: "Company name",
      required: true,
      requiredMessage: "Company name is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "employed",
      },
    },
    {
      fieldId: "jobTitle",
      type: "text",
      label: "Job title",
      required: true,
      requiredMessage: "Job title is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "employed",
      },
    },
    {
      fieldId: "university",
      type: "text",
      label: "University",
      required: true,
      requiredMessage: "University is required",
      visibility: {
        dependsOn: "employmentStatus",
        condition: "equals",
        value: "student",
      },
    },
    {
      fieldId: "portfolioUrl",
      type: "url",
      label: "Portfolio URL",
      validation: [
        { type: "url", requireAbsolute: true, message: "Enter a valid URL" },
      ],
    },
  ],
};

export default function ConditionalForm() {
  return (
    <DynamicForm
      formData={formData}
      onSubmit={(values, isValid) => {
        if (isValid) console.log("Form Data:", values);
      }}
    />
  );
}
`;

export const Code23 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<ConditionalForm />}
      title="Job Application Form"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code23;
