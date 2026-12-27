import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

type Country = { code: string; name: string };
type Plan = { id: string; name: string; price: number };

const formData: FormDataCollectionType = {
  formId: "subscription",
  options: {
    submit: { text: "Subscribe" },
    dynamicOptionsStatus: {
      loadingText: "Loading…",
      emptyText: "Nothing to choose from.",
      errorText: "This could not be loaded.",
      retryText: "Try again",
    },
  },
  fields: [
    {
      fieldId: "country",
      type: "select",
      label: "Country",
      placeholder: "Choose a country",
      required: true,
      requiredMessage: "Please choose a country.",
      dynamicOptions: {
        endpoint: "demo-api/en/countries.json",
        fetchOnInit: true,
        resultPath: "data",
        transformResponse: (countries: Country[]) =>
          countries.map(({ code, name }) => ({ value: code, label: name })),
      },
    },
    // Loads again whenever the country changes
    {
      fieldId: "city",
      type: "select",
      label: "City",
      placeholder: "Choose a city",
      disabled: ({ values }) => !values.country,
      dynamicOptions: {
        endpoint: "demo-api/en/cities/{{country}}.json",
        dependsOn: "country",
      },
    },
    // Cards to pick one item from
    {
      fieldId: "plan",
      type: "gridview",
      label: "Plan",
      classNames: { pagination: "example-hidden" }, // All plans fit on one page
      dynamicOptions: {
        endpoint: "demo-api/en/plans.json",
        pagination: { maxPage: 1 },
        transformResponse: (plans: Plan[]) =>
          plans.map(({ id, name, price }) => ({
            value: id,
            label: name,
            price,
          })),
      },
    },
  ],
};

// baseUrl goes before every endpoint, e.g. "https://api.example.com"
export default function SubscriptionForm({
  baseUrl,
  onSubmit,
}: {
  baseUrl: string;
  onSubmit: OnSubmitType;
}) {
  return <DynamicForm formData={{ ...formData, baseUrl }} onSubmit={onSubmit} />;
}
