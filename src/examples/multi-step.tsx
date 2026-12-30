import { useMemo, useState } from "react";
import {
  DynamicForm,
  type FormDataCollectionType,
  type FormFieldType,
  type OnSubmitType,
} from "react-forminate";

// Each step is a group or a container
const steps: FormFieldType[] = [
  {
    fieldId: "accountStep",
    type: "group",
    label: "Account",
    fields: [
      {
        fieldId: "email",
        type: "email",
        label: "Email",
        required: true,
        requiredMessage: "Please enter your email.",
        validation: [{ type: "email", message: "This email is not valid." }],
      },
      {
        fieldId: "shop",
        type: "text",
        label: "Name of your shop",
        description: "Checked for a second. “admin” is taken.",
        required: true,
        requiredMessage: "Please enter a name.",
        validation: [
          {
            // Your request; "Next" waits for the answer
            custom: async (value) => {
              await new Promise((resolve) => setTimeout(resolve, 1000));
              return value !== "admin";
            },
            message: "This name is taken.",
          },
        ],
      },
      {
        fieldId: "seller",
        type: "radio",
        label: "Who sells?",
        _defaultValue: "person",
        options: [
          { value: "person", label: "A person" },
          { value: "company", label: "A company (adds a step)" },
        ],
      },
    ],
  },
  {
    // Skipped, and not counted, unless the condition holds
    fieldId: "companyStep",
    type: "group",
    label: "Company",
    visibility: { dependsOn: "seller", condition: "equals", value: "company" },
    fields: [
      {
        fieldId: "vat",
        type: "text",
        label: "VAT number",
        required: true,
        requiredMessage: "Please enter the VAT number.",
      },
    ],
  },
  {
    fieldId: "logoStep",
    type: "group",
    label: "Logo",
    fields: [
      {
        fieldId: "logo",
        type: "file",
        accept: "image/*",
        label: "Your logo",
        description: "Optional. It is still here when you come back.",
      },
    ],
  },
  {
    fieldId: "confirmStep",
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
];

export default function OpenShopForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  const [step, setStep] = useState({ current: 1, total: 3 });

  // setStep is a function, so it can't come from JSON
  const formData = useMemo<FormDataCollectionType>(
    () => ({
      formId: "open-shop",
      options: { submit: { text: "Open the shop" } },
      fields: [
        {
          fieldId: "wizard",
          type: "multiStep",
          nextText: "Next",
          backText: "Back",
          progressText: "", // The header below shows it
          onStepChange: setStep,
          fields: steps,
        },
      ],
    }),
    []
  );

  return (
    <>
      <header className="example-steps">
        <p role="status">
          Step {step.current} of {step.total}
        </p>
        <progress value={step.current} max={step.total} aria-hidden="true" />
      </header>
      <DynamicForm formData={formData} onSubmit={onSubmit} />
    </>
  );
}
