import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "event-registration",
  options: {
    layout: { layoutType: "grid" },
    submit: { text: "Register" },
  },
  fields: [
    {
      fieldId: "name",
      type: "text",
      label: "Full name",
      required: true,
      requiredMessage: "Please enter your name.",
      gridColumn: 6,
    },
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
      requiredMessage: "Please enter your email.",
      validation: [{ type: "email", message: "This email is not valid." }],
      gridColumn: 6,
    },
    {
      fieldId: "ticket",
      type: "radio",
      label: "Ticket",
      _defaultValue: "online",
      options: [
        { value: "online", label: "Online" },
        { value: "onsite", label: "On site" },
      ],
    },
    // Only asked of people who come to the venue
    {
      fieldId: "meal",
      type: "select",
      label: "Lunch",
      placeholder: "Choose a meal",
      required: true,
      requiredMessage: "Please choose a meal.",
      options: [
        { value: "meat", label: "With meat" },
        { value: "vegetarian", label: "Vegetarian" },
        { value: "vegan", label: "Vegan" },
      ],
      visibility: { dependsOn: "ticket", condition: "equals", value: "onsite" },
    },
    {
      fieldId: "topics",
      type: "multiSelect",
      label: "Topics you like",
      placeholder: "Pick any",
      options: ["React", "TypeScript", "CSS", "Testing"],
    },
    {
      fieldId: "note",
      type: "textarea",
      label: "Anything we should know?",
      rows: 2,
    },
  ],
};

export default function RegistrationForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
