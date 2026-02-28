import type { CmsDocumentSchema } from "@/cms/schema-types";

export const contactLeadSchema: CmsDocumentSchema = {
  name: "contactLead",
  title: "Contact Lead",
  type: "document",
  description: "Inbound messages from contact form",
  fields: [
    { name: "name", title: "Name", type: "string", required: true },
    { name: "email", title: "Email", type: "string", required: true },
    { name: "message", title: "Message", type: "text", required: true },
    { name: "locale", title: "Locale", type: "string", required: true },
    { name: "createdAt", title: "Created At", type: "datetime", required: true },
  ],
};
