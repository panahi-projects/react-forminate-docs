import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "lockedStepForm",
  options: { submit: { text: "Pay" } },
  fields: [
    { fieldId: "nav", type: "stepper", ariaLabel: "Booking steps" },
    {
      fieldId: "code",
      type: "text",
      label: "Approval code",
      description: "Enter OPEN to unlock the payment.",
    },
    {
      fieldId: "wizard",
      type: "multiStep",
      progressText: "",
      lockedText: "Payment opens after the approval.",
      fields: [
        {
          fieldId: "trip",
          type: "group",
          label: "Trip",
          fields: [
            { fieldId: "city", type: "text", label: "City", required: true },
          ],
        },
        {
          fieldId: "payment",
          type: "group",
          label: "Payment",
          // Locked until "code" is OPEN
          stepLocked: {
            not: { dependsOn: "code", condition: "equals", value: "OPEN" },
          },
          fields: [
            { fieldId: "iban", type: "text", label: "IBAN", required: true },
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
  formId: "lockedStepForm",
  options: { submit: { text: "Pay" } },
  fields: [
    { fieldId: "nav", type: "stepper", ariaLabel: "Booking steps" },
    {
      fieldId: "code",
      type: "text",
      label: "Approval code",
      description: "Enter OPEN to unlock the payment.",
    },
    {
      fieldId: "wizard",
      type: "multiStep",
      progressText: "",
      lockedText: "Payment opens after the approval.",
      fields: [
        {
          fieldId: "trip",
          type: "group",
          label: "Trip",
          fields: [
            { fieldId: "city", type: "text", label: "City", required: true },
          ],
        },
        {
          fieldId: "payment",
          type: "group",
          label: "Payment",
          // Locked until "code" is OPEN
          stepLocked: {
            not: { dependsOn: "code", condition: "equals", value: "OPEN" },
          },
          fields: [
            { fieldId: "iban", type: "text", label: "IBAN", required: true },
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

export const Code28 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Locked Step"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code28;
