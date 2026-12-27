import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "profile",
  options: {
    layout: { layoutType: "grid" }, // 12 columns
    submit: { text: "Save profile" },
  },
  fields: [
    {
      fieldId: "fullName",
      type: "text",
      label: "Full name",
      placeholder: "Ada Lovelace",
      autoComplete: "name",
      required: true,
      requiredMessage: "Please enter your name.",
    },
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      placeholder: "ada@example.com",
      autoComplete: "email",
      required: true,
      requiredMessage: "Please enter your email.",
      validation: [{ type: "email", message: "This email is not valid." }],
    },
    {
      fieldId: "phone",
      type: "tel",
      label: "Phone",
      placeholder: "+49 30 1234567",
      gridColumn: 6,
      validation: [
        { pattern: "^\\+?[0-9 ]{7,15}$", message: "Digits and spaces only." },
      ],
    },
    {
      fieldId: "birthDate",
      type: "date",
      label: "Birth date",
      gridColumn: 6,
      validation: [
        { maxDate: "2010-12-31", message: "Choose a date before 2011." },
      ],
    },
    {
      fieldId: "website",
      type: "url",
      label: "Website",
      placeholder: "https://example.com",
      gridColumn: 6,
      validation: [
        { type: "url", requireHttps: true, message: "Start with https://" },
      ],
    },
    {
      fieldId: "experience",
      type: "number",
      label: "Years of experience",
      gridColumn: 6,
      validation: [{ min: 0, max: 60, message: "Between 0 and 60." }],
    },
    {
      fieldId: "bio",
      type: "textarea",
      label: "About you",
      description: "At most 200 characters.",
      rows: 3,
      validation: [{ maxLength: 200, message: "This text is too long." }],
    },
  ],
};

export default function ProfileForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
