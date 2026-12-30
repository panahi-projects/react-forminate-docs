import { useMemo, useState } from "react";
import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
  type StepperFieldType,
} from "react-forminate";

type Variant = NonNullable<StepperFieldType["variant"]>;

const looks: { variant: Variant; name: string }[] = [
  { variant: "numbers", name: "Numbers" },
  { variant: "dots", name: "Dots" },
  { variant: "bar", name: "Bar" },
  { variant: "tabs", name: "Tabs" },
];

const buildSchema = (
  variant: Variant,
  isBeside: boolean,
  isApproved: boolean
): FormDataCollectionType => ({
  formId: "trip-request",
  options: { submit: { text: "Book the trip" } },
  fields: [
    {
      // Both fields share a row if there is room, else the stepper is on top
      fieldId: "row",
      type: "container",
      as: "div",
      styles: { display: "flex", flexWrap: "wrap", gap: "1rem 2rem" },
      itemsParentAttributes: {
        nav: { style: { flex: isBeside ? "1 1 9rem" : "1 1 100%", minWidth: 0 } },
        wizard: { style: { flex: "3 1 15rem", minWidth: 0 } },
      },
      fields: [
        {
          fieldId: "nav",
          type: "stepper",
          variant,
          orientation: isBeside ? "vertical" : "horizontal",
          ariaLabel: "Steps of the request",
          // Only screen readers get these texts
          doneText: "completed",
          errorText: "has errors",
          lockedText: "locked",
        },
        {
          fieldId: "wizard",
          type: "multiStep",
          progressText: "", // The stepper shows it
          nextText: "Next",
          backText: "Back",
          lockedText: "Booking opens once your manager approves the trip.",
          fields: [
            {
              fieldId: "tripStep",
              type: "group",
              label: "Trip",
              fields: [
                {
                  fieldId: "city",
                  type: "text",
                  label: "Where to?",
                  required: true,
                  requiredMessage: "Please enter a city.",
                },
                {
                  fieldId: "days",
                  type: "number",
                  label: "Days",
                  _defaultValue: 2,
                },
              ],
            },
            {
              fieldId: "reasonStep",
              type: "group",
              label: "Reason",
              fields: [
                {
                  fieldId: "reason",
                  type: "textarea",
                  label: "Why do you travel?",
                  required: true,
                  requiredMessage: "Please enter a reason.",
                },
              ],
            },
            {
              fieldId: "bookingStep",
              type: "group",
              label: "Booking",
              // Your server has to check it again: a lock is no protection
              stepLocked: !isApproved,
              fields: [
                {
                  fieldId: "hotel",
                  type: "radio",
                  label: "Hotel",
                  required: true,
                  requiredMessage: "Please choose a hotel.",
                  options: [
                    { value: "station", label: "At the station" },
                    { value: "centre", label: "In the centre" },
                  ],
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
                  label: "I follow the travel policy",
                  required: true,
                  requiredMessage: "Please accept the travel policy.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});

export default function TripRequestForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  const [variant, setVariant] = useState<Variant>("numbers");
  const [isVertical, setIsVertical] = useState(false);
  // In a real app, the answer of your server
  const [isApproved, setIsApproved] = useState(false);

  // A bar is always horizontal
  const isBeside = isVertical && variant !== "bar";
  const formData = useMemo(
    () => buildSchema(variant, isBeside, isApproved),
    [variant, isBeside, isApproved]
  );

  return (
    <>
      <div className="example-toolbar" role="group" aria-label="Look of the stepper">
        {looks.map((look) => (
          <button
            key={look.variant}
            type="button"
            aria-pressed={variant === look.variant}
            onClick={() => setVariant(look.variant)}
          >
            {look.name}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={isBeside}
          disabled={variant === "bar"}
          onClick={() => setIsVertical(!isVertical)}
        >
          Vertical
        </button>
      </div>
      <div className="example-toolbar">
        <button
          type="button"
          aria-pressed={isApproved}
          onClick={() => setIsApproved(!isApproved)}
        >
          Approve as the manager
        </button>
      </div>
      <DynamicForm formData={formData} onSubmit={onSubmit} />
    </>
  );
}
