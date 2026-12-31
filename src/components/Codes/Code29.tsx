import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { useMemo, useState } from "react";
import { DynamicForm, parseSchema, validateSchema } from "react-forminate";

// What the database holds: a text, with the functions in it as texts
const stored = `{
  "formId": "tickets",
  "fields": [
    {
      "fieldId": "seats",
      "type": "number",
      "label": "Seats",
      "_defaultValue": 2,
      "validation": [
        {
          "custom": { "$fn": "(value) => value % 2 === 0" },
          "message": "We sell seats in pairs."
        }
      ]
    },
    {
      "fieldId": "total",
      "type": "content",
      "content": { "$fn": "({ values }) => 'Total: $' + values.seats * 15" }
    },
    {
      "fieldId": "code",
      "type": "text",
      "label": "Discount code (try SUMMER)",
      "validation": [
        { "custom": { "$host": "isKnownCode" }, "message": "We don't know this code." }
      ]
    }
  ]
}`;

// What stays in the app, because it needs the network
const host = {
  isKnownCode: async (value: unknown) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return value === "SUMMER";
  },
};

const App = () => {
  const [json, setJson] = useState(stored);
  const { schema, problems } = useMemo(() => {
    try {
      const data = JSON.parse(json);
      const issues = validateSchema(data, {
        parseSchema,
        hostNames: Object.keys(host),
      });
      return {
        schema: parseSchema(data, { host }),
        problems: issues.map(({ path, message }) => `${path}: ${message}`),
      };
    } catch (error) {
      return { problems: [String(error)] };
    }
  }, [json]);

  return (
    <>
      <label htmlFor="stored-json">
        The stored schema. Change a function, and the form follows:
      </label>
      <textarea
        id="stored-json"
        rows={12}
        spellCheck={false}
        style={{ width: "100%", fontFamily: "monospace", fontSize: 13 }}
        value={json}
        onChange={(event) => setJson(event.target.value)}
      />
      <ul role="status">
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ul>
      {schema && (
        <DynamicForm
          formData={schema}
          onSubmit={(values, isValid) => {
            console.log("Values:", values);
            console.log("Is Valid:", isValid);
          }}
        />
      )}
    </>
  );
};

const Code = `import { useMemo, useState } from "react";
import { DynamicForm, parseSchema, validateSchema } from "react-forminate";

// What the database holds: a text, with the functions in it as texts
const stored = \`{
  "formId": "tickets",
  "fields": [
    {
      "fieldId": "seats",
      "type": "number",
      "label": "Seats",
      "_defaultValue": 2,
      "validation": [
        {
          "custom": { "$fn": "(value) => value % 2 === 0" },
          "message": "We sell seats in pairs."
        }
      ]
    },
    {
      "fieldId": "total",
      "type": "content",
      "content": { "$fn": "({ values }) => 'Total: $' + values.seats * 15" }
    },
    {
      "fieldId": "code",
      "type": "text",
      "label": "Discount code (try SUMMER)",
      "validation": [
        { "custom": { "$host": "isKnownCode" }, "message": "We don't know this code." }
      ]
    }
  ]
}\`;

// What stays in the app, because it needs the network
const host = {
  isKnownCode: async (value: unknown) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return value === "SUMMER";
  },
};

const App = () => {
  const [json, setJson] = useState(stored);
  const { schema, problems } = useMemo(() => {
    try {
      const data = JSON.parse(json);
      const issues = validateSchema(data, {
        parseSchema,
        hostNames: Object.keys(host),
      });
      return {
        schema: parseSchema(data, { host }),
        problems: issues.map(({ path, message }) => \`\${path}: \${message}\`),
      };
    } catch (error) {
      return { problems: [String(error)] };
    }
  }, [json]);

  return (
    <>
      <label htmlFor="stored-json">
        The stored schema. Change a function, and the form follows:
      </label>
      <textarea
        id="stored-json"
        rows={12}
        spellCheck={false}
        style={{ width: "100%", fontFamily: "monospace", fontSize: 13 }}
        value={json}
        onChange={(event) => setJson(event.target.value)}
      />
      <ul role="status">
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ul>
      {schema && (
        <DynamicForm
          formData={schema}
          onSubmit={(values, isValid) => {
            console.log("Values:", values);
            console.log("Is Valid:", isValid);
          }}
        />
      )}
    </>
  );
};
`;

export const Code29 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Form From Stored JSON"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code29;
