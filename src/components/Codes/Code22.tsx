import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import {
  DynamicForm,
  FormRegistryProvider,
  useFormActions,
  useFormErrors,
  useFormValues,
  type FormDataCollectionType,
} from "react-forminate";

const FORM_ID = "hooksControlForm";

const formSchema: FormDataCollectionType = {
  formId: FORM_ID,
  title: "Contact",
  fields: [
    { fieldId: "name", type: "text", label: "Name", required: true },
    {
      fieldId: "email",
      type: "text",
      label: "Email",
      required: true,
      validation: [{ type: "email" }],
    },
  ],
};

// <!-- truncate-start -->
const Toolbar = () => {
  const values = useFormValues(FORM_ID);
  const errors = useFormErrors(FORM_ID);
  const { setValue, validateForm, resetForm } = useFormActions(FORM_ID);

  const fillSample = () => {
    setValue("name", "Ada Lovelace");
    setValue("email", "ada@example.com");
  };

  const validate = async () => {
    const isValid = await validateForm(formSchema);
    console.log("Is Valid:", isValid);
  };

  return (
    <div style={{ display: "flex", gap: 8, margin: "8px 0" }}>
      <button type="button" onClick={fillSample}>Fill sample</button>
      <button type="button" onClick={validate}>Validate</button>
      <button type="button" onClick={() => resetForm()}>Reset</button>
      <span>Name: {String(values.name ?? "")} · Errors: {Object.values(errors).filter(Boolean).length}</span>
    </div>
  );
};
// <!-- truncate-end -->

const App = () => {
  return (
    <FormRegistryProvider>
      <Toolbar />
      <DynamicForm formData={formSchema} />
    </FormRegistryProvider>
  );
};

const Code = `import {
  DynamicForm,
  FormRegistryProvider,
  useFormActions,
  useFormErrors,
  useFormValues,
  type FormDataCollectionType,
} from "react-forminate";

const FORM_ID = "hooksControlForm";

const formSchema: FormDataCollectionType = {
  formId: FORM_ID,
  title: "Contact",
  fields: [
    { fieldId: "name", type: "text", label: "Name", required: true },
    {
      fieldId: "email",
      type: "text",
      label: "Email",
      required: true,
      validation: [{ type: "email" }],
    },
  ],
};

// <!-- truncate-start -->
const Toolbar = () => {
  const values = useFormValues(FORM_ID);
  const errors = useFormErrors(FORM_ID);
  const { setValue, validateForm, resetForm } = useFormActions(FORM_ID);

  const fillSample = () => {
    setValue("name", "Ada Lovelace");
    setValue("email", "ada@example.com");
  };

  const validate = async () => {
    const isValid = await validateForm(formSchema);
    console.log("Is Valid:", isValid);
  };

  return (
    <div style={{ display: "flex", gap: 8, margin: "8px 0" }}>
      <button type="button" onClick={fillSample}>Fill sample</button>
      <button type="button" onClick={validate}>Validate</button>
      <button type="button" onClick={() => resetForm()}>Reset</button>
      <span>Name: {String(values.name ?? "")} · Errors: {Object.values(errors).filter(Boolean).length}</span>
    </div>
  );
};
// <!-- truncate-end -->

const App = () => {
  return (
    <FormRegistryProvider>
      <Toolbar />
      <DynamicForm formData={formSchema} />
    </FormRegistryProvider>
  );
};
`;

export const Code22 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Control The Form With Hooks"
      defaultTab="code"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code22;
