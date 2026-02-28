import type { CmsDocumentSchema } from "@/cms/schema-types";

export const siteSettingsSchema: CmsDocumentSchema = {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  description: "Global brand and contact settings",
  fields: [
    { name: "brandName", title: "Brand Name", type: "string", required: true },
    { name: "contactEmail", title: "Contact Email", type: "string", required: false },
    {
      name: "instagram",
      title: "Instagram URL",
      type: "string",
      required: false,
    },
    { name: "tiktok", title: "TikTok URL", type: "string", required: false },
    { name: "pinterest", title: "Pinterest URL", type: "string", required: false },
  ],
};
