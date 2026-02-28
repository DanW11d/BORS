import { contactLeadSchema } from "@/cms/schemas/contact-lead.schema";
import { homePageSchema } from "@/cms/schemas/home-page.schema";
import { lookbookFrameSchema } from "@/cms/schemas/lookbook-frame.schema";
import { newsletterSubscriberSchema } from "@/cms/schemas/newsletter-subscriber.schema";
import { productSchema } from "@/cms/schemas/product.schema";
import { siteSettingsSchema } from "@/cms/schemas/site-settings.schema";

export const cmsSchemas = [
  productSchema,
  lookbookFrameSchema,
  homePageSchema,
  siteSettingsSchema,
  newsletterSubscriberSchema,
  contactLeadSchema,
] as const;
