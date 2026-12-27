import {
  DynamicForm,
  registerField,
  useField,
  validationEngine,
  type BaseField,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

// 1. A field type of your own
function RatingField(props: BaseField) {
  const { fieldId, fieldValue, setValue } = useField(props);
  return (
    <div id={fieldId} role="group" aria-label="Rating" className="example-rating">
      {[1, 2, 3, 4, 5].map((stars) => (
        <button
          key={stars}
          type="button"
          aria-label={`${stars} / 5`}
          aria-pressed={fieldValue === stars}
          onClick={() => setValue(fieldId, stars)}
        >
          {stars <= Number(fieldValue) ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
registerField("rating", RatingField);

// 2. A validation rule of your own
validationEngine.registerStrategy("iban", {
  validate: (value, rule) => ({
    isValid: /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(
      String(value).replace(/\s/g, "").toUpperCase()
    ),
    message: rule.message,
  }),
});

// 3. An error message of your own
const ErrorBadge = ({ error }: { error: string }) => (
  <strong className="example-badge">⚠ {error}</strong>
);

const formData: FormDataCollectionType = {
  formId: "feedback",
  options: { submit: { text: "Send feedback" } },
  fields: [
    {
      fieldId: "stars",
      type: "rating",
      label: "How was our service?",
      required: true,
      requiredMessage: "Please rate our service.",
    },
    {
      fieldId: "iban",
      type: "text",
      label: "IBAN for your refund",
      placeholder: "DE89 3704 0044 0532 0130 00",
      validation: [{ type: "iban", message: "This is not an IBAN." }],
      errorComponent: ErrorBadge,
    },
  ],
};

export default function FeedbackForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
