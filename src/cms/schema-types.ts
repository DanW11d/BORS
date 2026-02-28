export type CmsFieldType =
  | "string"
  | "text"
  | "slug"
  | "image"
  | "array"
  | "object"
  | "boolean"
  | "number"
  | "datetime";

export interface CmsFieldDefinition {
  name: string;
  title: string;
  type: CmsFieldType;
  description?: string;
  required?: boolean;
  options?: Record<string, string | number | boolean>;
  fields?: CmsFieldDefinition[];
  of?: Array<{
    type: CmsFieldType | "reference";
    to?: string[];
  }>;
}

export interface CmsDocumentSchema {
  name: string;
  title: string;
  type: "document";
  description?: string;
  fields: CmsFieldDefinition[];
}
