import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

// Stands in for a request to your API
const isUsernameFree = async (value: unknown) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return !["admin", "root"].includes(String(value));
};

const formData: FormDataCollectionType = {
  formId: "sign-up",
  options: {
    scrollOnErrorValidation: true,
    submit: { text: "Create account" },
  },
  fields: [
    {
      fieldId: "username",
      type: "text",
      label: "Username",
      description: "“admin” and “root” are taken.",
      required: true,
      requiredMessage: "Please choose a username.",
      // The first rule that fails sets the message
      validation: [
        { minLength: 3, maxLength: 16, message: "Use 3 to 16 characters." },
        { pattern: "^[a-z0-9_]+$", message: "Only a-z, 0-9 and _." },
        { custom: isUsernameFree, message: "This username is taken." },
      ],
    },
    {
      fieldId: "age",
      type: "number",
      label: "Age",
      validation: [{ min: 18, message: "You have to be 18 or older." }],
    },
    {
      fieldId: "password",
      type: "password",
      label: "Password",
      autoComplete: "new-password",
      required: true,
      requiredMessage: "Please choose a password.",
      validation: [
        {
          type: "password",
          minLength: 10,
          requireSpecialChar: false,
          message: "10 or more characters, with A-Z, a-z and 0-9.",
        },
      ],
    },
    {
      fieldId: "confirmPassword",
      type: "password",
      label: "Repeat the password",
      autoComplete: "new-password",
      required: true,
      requiredMessage: "Please repeat the password.",
      validation: [
        {
          type: "equalTo",
          equalTo: "{{password}}",
          message: "The passwords are different.",
        },
      ],
    },
  ],
};

export default function SignUpForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
