import { useState } from "react";
import {
  DynamicForm,
  FormRegistryProvider,
  useFormActions,
  useFormValues,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "contact",
  options: {
    layout: { layoutType: "grid" },
    submit: { visible: false }, // The button fields below do its job
  },
  fields: [
    {
      fieldId: "name",
      type: "text",
      label: "Name",
      required: true,
      requiredMessage: "Please enter a name.",
    },
    {
      fieldId: "email",
      type: "email",
      label: "Email",
      required: true,
      requiredMessage: "Please enter an email.",
      validation: [{ type: "email", message: "This email is not valid." }],
    },
    {
      fieldId: "send",
      type: "button",
      buttonType: "submit",
      text: "Send",
      gridColumn: 6,
    },
    {
      fieldId: "reset",
      type: "button",
      buttonType: "reset",
      variant: "secondary",
      text: "Start over",
      gridColumn: 6,
    },
  ],
};

// Not a part of the form: it finds it by its formId
function Toolbar() {
  const values = useFormValues("contact");
  const { setValue, validateForm, resetForm } = useFormActions("contact");
  const [message, setMessage] = useState("");

  const fill = () => {
    setValue("name", "Ada Lovelace");
    setValue("email", "ada@example.com");
  };
  const check = async () => {
    const isValid = await validateForm(formData);
    setMessage(isValid ? "The form is valid." : "Something is missing.");
  };

  return (
    <div className="example-toolbar">
      <button type="button" onClick={fill}>
        Fill in
      </button>
      <button type="button" onClick={check}>
        Check
      </button>
      <button type="button" onClick={() => resetForm()}>
        Clear
      </button>
      <p role="status">{message}</p>
      <pre dir="ltr">{JSON.stringify(values, null, 2)}</pre>
    </div>
  );
}

export default function ContactForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return (
    <FormRegistryProvider>
      <Toolbar />
      <DynamicForm formData={formData} onSubmit={onSubmit} />
    </FormRegistryProvider>
  );
}
