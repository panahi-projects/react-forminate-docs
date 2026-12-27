import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "teams",
  options: {
    submit: { text: "Assign" },
    // The texts for every field of the form
    dynamicOptionsStatus: {
      loadingText: "Loading the people…",
      emptyText: "Nobody is in this team yet.",
      errorText: "The people could not be loaded.",
      retryText: "Try again",
    },
  },
  fields: [
    {
      fieldId: "team",
      type: "select",
      label: "Team",
      placeholder: "Choose a team",
      options: [
        { value: "design", label: "Design (has people)" },
        { value: "legal", label: "Legal (is empty)" },
        { value: "missing", label: "Sales (the request fails)" },
      ],
    },
    {
      fieldId: "lead",
      type: "radio",
      label: "Team lead",
      options: [],
      dynamicOptions: {
        endpoint: "demo-api/en/teams/{{team}}.json",
        dependsOn: "team",
      },
    },
    {
      fieldId: "members",
      type: "checkbox",
      label: "Members",
      layout: "inline",
      dynamicOptions: {
        endpoint: "demo-api/en/teams/{{team}}.json",
        dependsOn: "team",
        // One field can have its own texts
        status: { emptyText: "There are no members to pick." },
      },
    },
  ],
};

export default function TeamForm({
  baseUrl,
  onSubmit,
}: {
  baseUrl: string;
  onSubmit: OnSubmitType;
}) {
  return <DynamicForm formData={{ ...formData, baseUrl }} onSubmit={onSubmit} />;
}
