import type { CmsFieldDefinition } from "@/cms/schema-types";

export const localizedStringField: CmsFieldDefinition = {
  name: "localizedString",
  title: "Localized String",
  type: "object",
  fields: [
    { name: "ru", title: "Russian (RU)", type: "string", required: true },
    { name: "en", title: "English (EN)", type: "string", required: true },
    { name: "by", title: "Belarusian (BY)", type: "string", required: true },
  ],
};
