import {
  DynamicForm,
  type Condition,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const isBusiness: Condition = {
  dependsOn: "account",
  condition: "equals",
  value: "business",
};

const formData: FormDataCollectionType = {
  formId: "account",
  options: {
    submit: {
      text: "Open account",
      loadingText: "Opening…",
      // The button waits for the terms
      disabled: {
        not: { dependsOn: "terms", condition: "equals", value: "true" },
      },
    },
  },
  fields: [
    {
      fieldId: "account",
      type: "radio",
      label: "Account",
      _defaultValue: "personal",
      options: [
        { value: "personal", label: "Personal" },
        { value: "business", label: "Business" },
      ],
    },
    {
      fieldId: "country",
      type: "select",
      label: "Country",
      placeholder: "Choose a country",
      options: [
        { value: "de", label: "Germany" },
        { value: "ir", label: "Iran" },
        { value: "jp", label: "Japan" },
      ],
    },
    {
      fieldId: "vat",
      type: "text",
      label: "VAT number",
      description: "For a business. Required in Germany and Japan.",
      requiredMessage: "Please enter the VAT number.",
      disabled: { not: isBusiness },
      required: {
        and: [
          isBusiness,
          { dependsOn: "country", condition: "in", value: ["de", "jp"] },
        ],
      },
    },
    {
      fieldId: "discount",
      type: "text",
      label: "Discount code",
      description: "For a business, or anyone in Iran.",
      visibility: {
        or: [
          isBusiness,
          { dependsOn: "country", condition: "equals", value: "ir" },
        ],
      },
    },
    { fieldId: "terms", type: "checkbox", label: "I accept the terms" },
  ],
};

export default function AccountForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return (
    <DynamicForm
      formData={formData}
      // While the promise is pending, the button shows loadingText
      onSubmit={async (values, isValid) => {
        if (isValid) await new Promise((resolve) => setTimeout(resolve, 1500));
        onSubmit(values, isValid);
      }}
    />
  );
}
