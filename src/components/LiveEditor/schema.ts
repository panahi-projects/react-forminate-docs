import type { FormDataCollectionType } from "react-forminate";

export const INITIAL_CODE = `const formData = {
  formId: "signup",
  fields: [
    {
      fieldId: "name",
      type: "text",
      label: "Full name",
      required: true,
    },
    {
      fieldId: "email",
      type: "email",
      label: "Work email",
      placeholder: "you@company.com",
      required: true,
      validation: [{ type: "email" }],
    },
    {
      fieldId: "plan",
      type: "radio",
      label: "Plan",
      options: ["Free", "Team"],
      _defaultValue: "Free",
    },
    {
      fieldId: "seats",
      type: "number",
      label: "Seats",
      _defaultValue: 5,
      // Only shown for the Team plan
      visibility: ({ values }) => values.plan === "Team",
    },
  ],
  options: { submit: { text: "Create account" } },
};`;

type Result =
  | { schema: FormDataCollectionType; error?: undefined }
  | { schema?: undefined; error: string };

const TYPES =
  "text number email password tel url search date textarea select multiSelect radio checkbox file group container gridview button content spacer".split(
    " "
  );

const checkFields = (fields: any, path = "fields") => {
  if (!Array.isArray(fields)) throw new Error(`${path} must be a list`);
  fields.forEach((field, i) => {
    if (!field?.type || !field.fieldId)
      throw new Error(`${path}[${i}] needs a fieldId and a type`);
    if (!TYPES.includes(field.type))
      throw new Error(`Unknown type "${field.type}". Try ${TYPES.join(", ")}`);
    if (field.fields) checkFields(field.fields, `${path}[${i}].fields`);
  });
};

/** Runs the visitor's own code in the visitor's own page, like a console. */
export const evaluateSchema = (code: string): Result => {
  try {
    const schema = new Function(`"use strict";${code}\nreturn typeof formData === "undefined" ? null : formData;`)();
    if (!schema) throw new Error("Declare a formData object");
    if (!schema.formId) throw new Error("formData needs a formId");
    checkFields(schema.fields);
    return { schema };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
};
