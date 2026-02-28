import type { CmsDocumentSchema } from "@/cms/schema-types";

export const newsletterSubscriberSchema: CmsDocumentSchema = {
  name: "newsletterSubscriber",
  title: "Newsletter Subscriber",
  type: "document",
  description: "Email captures from home page newsletter form",
  fields: [
    { name: "email", title: "Email", type: "string", required: true },
    { name: "source", title: "Source", type: "string", required: true },
    { name: "createdAt", title: "Created At", type: "datetime", required: true },
  ],
};
