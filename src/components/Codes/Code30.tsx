import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "returnForm",
  options: { submit: { text: "Send it back" } },
  fields: [
    {
      fieldId: "order",
      type: "text",
      label: "Order number (1001 or 1002)",
      _defaultValue: "1001",
    },
    {
      fieldId: "find",
      type: "button",
      text: "Find the order",
      events: {
        onCustomClick: {
          request: {
            endpoint: "demo-api/en/orders/{{order}}.json",
            loadingText: "Looking for it…",
          },
          onSuccess: {
            set: { name: "{{$response.customer.name}}" },
            setOptions: { item: "{{$response.items}}" },
            message: "Found {{$response.items.length}} items.",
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
    { fieldId: "name", type: "text", label: "Name", required: true },
    {
      fieldId: "item",
      type: "select",
      label: "Item to send back",
      placeholder: "Find the order first",
      options: [],
      required: true,
    },
  ],
};

// baseUrl goes before every endpoint, e.g. "https://api.example.com/"
const App = ({ baseUrl }: { baseUrl: string }) => {
  return (
    <DynamicForm
      formData={{ ...formSchema, baseUrl }}
      allowedEndpoints={[`${baseUrl}demo-api/en/orders/`]}
      onSubmit={(values, isValid) => {
        console.log("Values:", values);
        console.log("Is Valid:", isValid);
      }}
    />
  );
};

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

const formSchema: FormDataCollectionType = {
  formId: "returnForm",
  options: { submit: { text: "Send it back" } },
  fields: [
    {
      fieldId: "order",
      type: "text",
      label: "Order number (1001 or 1002)",
      _defaultValue: "1001",
    },
    {
      fieldId: "find",
      type: "button",
      text: "Find the order",
      events: {
        onCustomClick: {
          request: {
            endpoint: "demo-api/en/orders/{{order}}.json",
            loadingText: "Looking for it…",
          },
          onSuccess: {
            set: { name: "{{$response.customer.name}}" },
            setOptions: { item: "{{$response.items}}" },
            message: "Found {{$response.items.length}} items.",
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
    { fieldId: "name", type: "text", label: "Name", required: true },
    {
      fieldId: "item",
      type: "select",
      label: "Item to send back",
      placeholder: "Find the order first",
      options: [],
      required: true,
    },
  ],
};

// baseUrl goes before every endpoint, e.g. "https://api.example.com/"
const App = ({ baseUrl }: { baseUrl: string }) => {
  return (
    <DynamicForm
      formData={{ ...formSchema, baseUrl }}
      allowedEndpoints={[\`\${baseUrl}demo-api/en/orders/\`]}
      onSubmit={(values, isValid) => {
        console.log("Values:", values);
        console.log("Is Valid:", isValid);
      }}
    />
  );
};
`;

export const Code30 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App baseUrl={useBaseUrl("/")} />}
      title="Request on a Click"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code30;
