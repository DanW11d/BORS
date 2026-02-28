import type { CmsDocumentSchema } from "@/cms/schema-types";

export const productSchema: CmsDocumentSchema = {
  name: "product",
  title: "Product",
  type: "document",
  description: "Collection product card and detail page content",
  fields: [
    { name: "title", title: "Title", type: "object", required: true },
    { name: "slug", title: "Slug", type: "slug", required: true },
    {
      name: "category",
      title: "Category",
      type: "string",
      required: true,
      options: {
        list: "tops,bottoms,outerwear,accessories",
      },
    },
    { name: "story", title: "Short Story", type: "object", required: true },
    { name: "description", title: "Long Description", type: "object", required: true },
    {
      name: "highlights",
      title: "Highlights",
      type: "array",
      required: true,
      of: [{ type: "object" }],
    },
    { name: "materials", title: "Materials", type: "object", required: true },
    { name: "fit", title: "Fit", type: "object", required: true },
    { name: "care", title: "Care", type: "object", required: true },
    { name: "palette", title: "Palette", type: "object", required: true },
    { name: "primaryImage", title: "Primary Image", type: "image", required: true },
    { name: "secondaryImage", title: "Secondary Image", type: "image", required: true },
    { name: "featured", title: "Featured on Home", type: "boolean", required: true },
    { name: "order", title: "Sort Order", type: "number", required: true },
  ],
};
