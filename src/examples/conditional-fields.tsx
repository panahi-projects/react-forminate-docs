import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "career",
  options: { submit: { text: "Send" } },
  fields: [
    {
      fieldId: "status",
      type: "radio",
      label: "What do you do?",
      options: [
        { value: "employed", label: "I work" },
        { value: "student", label: "I study" },
      ],
    },
    // A condition: plain data, so it also works in JSON
    {
      fieldId: "company",
      type: "text",
      label: "Company",
      required: true,
      requiredMessage: "Please enter your company.",
      visibility: { dependsOn: "status", condition: "equals", value: "employed" },
    },
    {
      fieldId: "school",
      type: "text",
      label: "School",
      visibility: { dependsOn: "status", condition: "equals", value: "student" },
    },
    { fieldId: "years", type: "number", label: "Years of experience" },
    {
      fieldId: "mentor",
      type: "checkbox",
      label: "I can mentor others",
      visibility: { dependsOn: "years", condition: "greater_than", value: 5 },
    },
    // A function: any logic
    {
      fieldId: "summary",
      type: "content",
      as: "p",
      content: ({ values }) =>
        Number(values.years) > 5 ? "Welcome, expert!" : "Welcome!",
    },
    {
      fieldId: "contact",
      type: "select",
      label: "How may we reach you?",
      placeholder: "Choose one",
      options: [
        { value: "email", label: "By email" },
        { value: "phone", label: "By phone" },
      ],
    },
    {
      fieldId: "address",
      type: "text",
      label: ({ values }) =>
        values.contact === "phone" ? "Phone number" : "Email address",
      disabled: ({ values }) => !values.contact,
      required: ({ values }) => Boolean(values.contact),
      requiredMessage: "We need this to reach you.",
    },
  ],
};

export default function CareerForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
