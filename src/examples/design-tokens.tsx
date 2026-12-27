import { useState, type CSSProperties } from "react";
import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

// The variables work on any element around the form, also in a stylesheet
const looks = {
  violet: {
    padding: 20,
    borderRadius: 16,
    color: "#1e1b4b",
    background: "#f5f3ff",
    colorScheme: "light",
    "--rf-primary": "#7c3aed",
    "--rf-primary-hover": "#6d28d9",
    "--rf-on-primary": "#ffffff",
    "--rf-text": "#1e1b4b",
    "--rf-text-muted": "#5b5780",
    "--rf-background": "#ffffff",
    "--rf-border": "#a78bfa",
    "--rf-border-strong": "#8b5cf6",
    "--rf-ring": "rgb(124 58 237 / 25%)",
    "--rf-error": "#be123c",
    "--rf-radius": "14px",
  },
  night: {
    padding: 20,
    borderRadius: 4,
    color: "#e2e8f0",
    background: "#0f172a",
    colorScheme: "dark",
    "--rf-primary": "#38bdf8",
    "--rf-primary-hover": "#7dd3fc",
    "--rf-on-primary": "#082f49",
    "--rf-text": "#f1f5f9",
    "--rf-text-muted": "#a3b1c6",
    "--rf-background": "#1e293b",
    "--rf-border": "#64748b",
    "--rf-border-strong": "#94a3b8",
    "--rf-ring": "rgb(56 189 248 / 30%)",
    "--rf-error": "#fda4af",
    "--rf-radius": "2px",
  },
} as Record<string, CSSProperties>;

const formData: FormDataCollectionType = {
  formId: "newsletter",
  options: { submit: { text: "Subscribe" } },
  fields: [
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      placeholder: "ada@example.com",
      required: true,
      requiredMessage: "Please enter your email.",
      validation: [{ type: "email", message: "This email is not valid." }],
    },
    {
      fieldId: "rhythm",
      type: "radio",
      label: "How often?",
      _defaultValue: "weekly",
      options: [
        { value: "weekly", label: "Every week" },
        { value: "monthly", label: "Every month" },
      ],
    },
  ],
};

export default function NewsletterForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  const [look, setLook] = useState("violet");
  return (
    <>
      <div className="example-toolbar">
        <button
          type="button"
          aria-pressed={look === "violet"}
          onClick={() => setLook("violet")}
        >
          Violet
        </button>
        <button
          type="button"
          aria-pressed={look === "night"}
          onClick={() => setLook("night")}
        >
          Night
        </button>
      </div>
      <div style={looks[look]}>
        <DynamicForm formData={formData} onSubmit={onSubmit} />
      </div>
    </>
  );
}
