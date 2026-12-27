import {
  DynamicForm,
  FormThemeProvider,
  type FormDataCollectionType,
  type FormTheme,
  type OnSubmitType,
} from "react-forminate";

const theme: FormTheme = {
  unstyled: true, // No default styles: every class comes from here
  classNames: {
    form: "rounded-2xl bg-white p-6 text-slate-900 shadow-lg",
    fields: "grid gap-x-4 gap-y-1 sm:grid-cols-2",
    container: "flex flex-col gap-1",
    label: "text-sm font-medium text-slate-700",
    required: "ms-1 text-rose-600",
    input:
      "w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-900 focus:outline-2 focus:outline-indigo-600",
    inputError: "border-rose-600",
    error: "min-h-5 text-xs text-rose-700",
    errorPlaceholder: "min-h-5",
    submit:
      "mt-2 w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700",
  },
};

const formData: FormDataCollectionType = {
  formId: "booking",
  options: { submit: { text: "Book a table" } },
  fields: [
    {
      fieldId: "name",
      type: "text",
      label: "Name",
      required: true,
      requiredMessage: "Please enter your name.",
    },
    {
      fieldId: "date",
      type: "date",
      label: "Date",
      required: true,
      requiredMessage: "Please choose a date.",
    },
    {
      fieldId: "guests",
      type: "number",
      label: "Guests",
      _defaultValue: 2,
      validation: [{ min: 1, max: 12, message: "From 1 to 12 guests." }],
    },
    {
      fieldId: "area",
      type: "select",
      label: "Area",
      placeholder: "Anywhere",
      options: [
        { value: "inside", label: "Inside" },
        { value: "terrace", label: "Terrace" },
      ],
    },
    {
      fieldId: "wishes",
      type: "textarea",
      label: "Wishes",
      rows: 2,
      containerClassName: "sm:col-span-2",
    },
  ],
};

export default function BookingForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return (
    <FormThemeProvider theme={theme}>
      <DynamicForm formData={formData} onSubmit={onSubmit} />
    </FormThemeProvider>
  );
}
