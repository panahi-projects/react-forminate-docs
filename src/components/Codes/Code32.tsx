import { CodeProps } from "@site/types";
import { CodePreview } from "../CodePlayground";
import { DynamicForm, type FormDataCollectionType } from "react-forminate";

// An image as text: it needs no file and no request
const plane = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#7c9cff" d="M2 21 23 12 2 3v7l15 2-15 2z"/></svg>'
)}`;

// "inline", because the reset of Tailwind CSS makes an svg a block
const UploadIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" style={{ display: "inline" }}>
    <path
      fill="currentColor"
      d="M11 16V8L8 11 6.5 9.5 12 4l5.5 5.5L16 11l-3-3v8zM4 20v-5h2v3h12v-3h2v5z"
    />
  </svg>
);

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16">
    <path fill="none" stroke="currentColor" strokeWidth="2" d="m6 9 6 6 6-6" />
  </svg>
);

const formSchema: FormDataCollectionType = {
  formId: "contactForm",
  options: { layout: { layoutType: "grid" } },
  fields: [
    {
      fieldId: "heading",
      type: "content",
      as: "h3",
      content: "Contact us",
      gridColumn: 9,
    },
    {
      fieldId: "plane",
      type: "content",
      src: plane,
      alt: "", // It only decorates
      width: 56,
      height: 56,
      gridColumn: 3,
      styles: { marginInlineStart: "auto" },
    },
    {
      fieldId: "topics",
      type: "multiSelect",
      label: "Topics",
      options: ["Orders", "Returns", "Other"],
      _defaultValue: ["Orders"],
      icons: { chevron: <ChevronIcon />, remove: "✕", check: "●" },
    },
    {
      fieldId: "document",
      type: "file",
      label: "Document",
      icons: { upload: UploadIcon, remove: "✕" },
      styles: { maxWidth: "80%" }, // Room for the icon on a phone
    },
  ],
};

const App = () => (
  <DynamicForm
    formData={formSchema}
    onSubmit={(values, isValid) => console.log(values, isValid)}
  />
);

const Code = `import { DynamicForm, type FormDataCollectionType } from "react-forminate";

// An image as text: it needs no file and no request
const plane = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#7c9cff" d="M2 21 23 12 2 3v7l15 2-15 2z"/></svg>'
)}\`;

// "inline", because the reset of Tailwind CSS makes an svg a block
const UploadIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" style={{ display: "inline" }}>
    <path
      fill="currentColor"
      d="M11 16V8L8 11 6.5 9.5 12 4l5.5 5.5L16 11l-3-3v8zM4 20v-5h2v3h12v-3h2v5z"
    />
  </svg>
);

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16">
    <path fill="none" stroke="currentColor" strokeWidth="2" d="m6 9 6 6 6-6" />
  </svg>
);

const formSchema: FormDataCollectionType = {
  formId: "contactForm",
  options: { layout: { layoutType: "grid" } },
  fields: [
    {
      fieldId: "heading",
      type: "content",
      as: "h3",
      content: "Contact us",
      gridColumn: 9,
    },
    {
      fieldId: "plane",
      type: "content",
      src: plane,
      alt: "", // It only decorates
      width: 56,
      height: 56,
      gridColumn: 3,
      styles: { marginInlineStart: "auto" },
    },
    {
      fieldId: "topics",
      type: "multiSelect",
      label: "Topics",
      options: ["Orders", "Returns", "Other"],
      _defaultValue: ["Orders"],
      icons: { chevron: <ChevronIcon />, remove: "✕", check: "●" },
    },
    {
      fieldId: "document",
      type: "file",
      label: "Document",
      icons: { upload: UploadIcon, remove: "✕" },
      styles: { maxWidth: "80%" }, // Room for the icon on a phone
    },
  ],
};

const App = () => (
  <DynamicForm
    formData={formSchema}
    onSubmit={(values, isValid) => console.log(values, isValid)}
  />
);
`;

export const Code32 = ({
  description = "",
  features = [],
  keywords = [],
}: CodeProps) => {
  return (
    <CodePreview
      code={Code}
      component={<App />}
      title="Image and Icons"
      defaultTab="preview"
      description={description}
      features={features}
      keywords={keywords}
    />
  );
};

export default Code32;
