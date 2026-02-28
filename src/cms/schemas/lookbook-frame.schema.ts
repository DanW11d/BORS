import type { CmsDocumentSchema } from "@/cms/schema-types";

export const lookbookFrameSchema: CmsDocumentSchema = {
  name: "lookbookFrame",
  title: "Lookbook Frame",
  type: "document",
  description: "Single lookbook slide for strip and gallery views",
  fields: [
    { name: "title", title: "Title", type: "object", required: true },
    { name: "subtitle", title: "Subtitle", type: "object", required: true },
    { name: "image", title: "Image", type: "image", required: true },
    { name: "order", title: "Sort Order", type: "number", required: true },
  ],
};
