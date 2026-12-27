import {
  DynamicForm,
  type FormDataCollectionType,
  type OnSubmitType,
} from "react-forminate";

const formData: FormDataCollectionType = {
  formId: "files",
  options: { submit: { text: "Send files" } },
  fields: [
    {
      fieldId: "photo",
      type: "file",
      label: "Photo",
      description: "An image of up to 2 MB, stored as base64 text.",
      accept: "image/*",
      maxSizeMB: 2,
      storageFormat: "base64",
      required: true,
      requiredMessage: "Please choose a photo.",
    },
    {
      fieldId: "documents",
      type: "file",
      label: "Documents",
      description: "PDF or text files. Only their name, type and size are stored.",
      accept: ".pdf,.txt",
      fileTypes: ["application/pdf", "text/plain"],
      multiple: true,
      storageFormat: "metadata",
    },
    {
      fieldId: "attachment",
      type: "file",
      label: "Attachment",
      description: "Any file, stored as a File: the default, ready for FormData.",
      storageFormat: "file",
    },
  ],
};

export default function UploadForm({ onSubmit }: { onSubmit: OnSubmitType }) {
  return <DynamicForm formData={formData} onSubmit={onSubmit} />;
}
