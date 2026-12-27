import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "workshop",
  options: { submit: { text: "Book my place" } },
  fields: [
    {
      fieldId: "plan",
      type: "select",
      label: "Workshop",
      placeholder: "Choose a workshop",
      required: true,
      requiredMessage: "Please choose a workshop.",
      // What is stored, and what people see
      options: [
        { value: "forms", label: "Forms in React" },
        { value: "a11y", label: "Accessible forms" },
        { value: "design", label: "Design systems" },
      ],
    },
    {
      fieldId: "skills",
      type: "multiSelect",
      label: "Skills",
      placeholder: "Search and pick",
      // A plain text is both value and label
      options: ["React", "TypeScript", "Node.js", "CSS", "GraphQL", "Testing"],
    },
    {
      fieldId: "size",
      type: "radio",
      label: "T-shirt size",
      layout: "inline",
      required: true,
      requiredMessage: "Please choose a size.",
      options: ["S", "M", "L", "XL"],
    },
    {
      fieldId: "days",
      type: "checkbox",
      label: "Days (two or more)",
      layout: "inline",
      options: [
        { value: "mon", label: "Monday" },
        { value: "tue", label: "Tuesday" },
        { value: "wed", label: "Wednesday" },
      ],
      validation: [{ minItems: 2, message: "Pick at least two days." }],
    },
    // Without options, a checkbox is a single yes or no
    {
      fieldId: "terms",
      type: "checkbox",
      label: "I accept the terms",
      singlePositiveAnswerValue: true,
      singleNegativeAnswerValue: false,
      required: true,
      requiredMessage: "Please accept the terms.",
    },
  ],
};

export default function WorkshopForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
