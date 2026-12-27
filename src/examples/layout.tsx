import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "delivery",
  options: {
    layout: { layoutType: "grid" },
    submit: { text: "Continue" },
  },
  fields: [
    {
      fieldId: "intro",
      type: "content",
      as: "p",
      content: "We only need this once, for your first order.",
    },
    // A fieldset with a legend
    {
      fieldId: "person",
      type: "group",
      label: "Who is it for?",
      fields: [
        { fieldId: "firstName", type: "text", label: "First name" },
        { fieldId: "lastName", type: "text", label: "Last name" },
      ],
    },
    { fieldId: "gap", type: "spacer", as: "div", height: 24 },
    // A box with its own columns
    {
      fieldId: "address",
      type: "container",
      as: "section",
      columns: 2,
      gap: 16,
      header: <strong>Where should it go?</strong>,
      itemsParentAttributes: { street: { colSpan: 2 } },
      fields: [
        { fieldId: "street", type: "text", label: "Street" },
        { fieldId: "zip", type: "text", label: "ZIP code" },
        { fieldId: "city", type: "text", label: "City" },
      ],
    },
    // Half of the 12 columns, with 3 empty ones on each side
    {
      fieldId: "coupon",
      type: "text",
      label: "Coupon",
      gridColumn: 6,
      offsetColumnStart: 3,
      offsetColumnEnd: 3,
    },
  ],
};

export default function DeliveryForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
