import { DynamicForm, parseSchema, type OnSubmitType } from "react-forminate";

// What your server sends: only data. "$fn" holds the text of a function,
// "$host" the name of one in your app.
const stored = {
  formId: "return-request",
  options: { submit: { text: "Request the return" } },
  fields: [
    {
      fieldId: "order",
      type: "text",
      label: "Order number",
      description: "Try 1001, 1002 or any other number.",
      _defaultValue: "1001",
      required: true,
      requiredMessage: "Please enter the order number.",
    },
    // A click asks the server and fills in the fields below
    {
      fieldId: "find",
      type: "button",
      text: "Find the order",
      variant: "secondary",
      events: {
        onCustomClick: {
          request: {
            endpoint: "demo-api/en/orders/{{order}}.json",
            loadingText: "Looking for it…",
          },
          onSuccess: {
            set: { name: "{{$response.customer.name}}" },
            setOptions: { item: "{{$response.items}}" },
            message: "Found the order.",
            tone: "success",
          },
          onError: {
            if: { dependsOn: "$status", condition: "equals", value: 404 },
            then: { message: "There is no order {{order}}.", tone: "error" },
            else: { message: "Please try again later.", tone: "error" },
          },
        },
      },
    },
    {
      fieldId: "name",
      type: "text",
      label: "Name",
      required: true,
      requiredMessage: "Please enter your name.",
    },
    {
      fieldId: "item",
      type: "select",
      label: "Item to send back",
      placeholder: "Find the order first",
      options: [],
      required: true,
      requiredMessage: "Please choose an item.",
    },
    { fieldId: "bought", type: "date", label: "Bought on" },
    {
      fieldId: "received",
      type: "date",
      label: "Received on",
      validation: [
        { minDate: "{{bought}}", message: "This is before you bought it." },
        {
          custom: { $fn: "(value) => new Date(value) <= new Date()" },
          message: "This day is still to come.",
        },
      ],
    },
    {
      fieldId: "reason",
      type: "textarea",
      label: {
        $fn: "({ values }) => values.name ? 'What is wrong with it, ' + values.name + '?' : 'What is wrong with it?'",
      },
      validation: [
        { custom: { $host: "isPolite" }, message: "Please stay friendly." },
      ],
    },
  ],
};

// What the schema may use of your app
const host = {
  isPolite: (value: unknown) => !/!!/.test(String(value)),
};

// Once, or with useMemo in a component
const formData = parseSchema(stored, { host });

// baseUrl goes before every endpoint, e.g. "https://api.example.com/"
export default function ReturnForm({
  baseUrl,
  onSubmit,
}: {
  baseUrl: string;
  onSubmit: OnSubmitType;
}) {
  return (
    <DynamicForm
      formData={{ ...formData, baseUrl }}
      allowedEndpoints={[`${baseUrl}demo-api/`]}
      onSubmit={onSubmit}
    />
  );
}
