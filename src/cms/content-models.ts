export interface CmsLocalizedString {
  ru: string;
  en: string;
  by: string;
}

export interface CmsImageAsset {
  url: string;
  alt: CmsLocalizedString;
}

export interface CmsProduct {
  id: string;
  slug: string;
  title: CmsLocalizedString;
  category: "tops" | "bottoms" | "outerwear" | "accessories";
  story: CmsLocalizedString;
  description: CmsLocalizedString;
  highlights: CmsLocalizedString[];
  materials: CmsLocalizedString;
  fit: CmsLocalizedString;
  care: CmsLocalizedString;
  palette: CmsLocalizedString;
  primaryImage: CmsImageAsset;
  secondaryImage: CmsImageAsset;
  featured: boolean;
  order: number;
}

export interface CmsLookbookFrame {
  id: string;
  title: CmsLocalizedString;
  subtitle: CmsLocalizedString;
  image: CmsImageAsset;
  order: number;
}

export interface CmsHomePage {
  heroEyebrow: CmsLocalizedString;
  heroTitle: CmsLocalizedString;
  heroDescription: CmsLocalizedString;
  heroCtaLabel: CmsLocalizedString;
  introTitle: CmsLocalizedString;
  introDescription: CmsLocalizedString;
  introButton: CmsLocalizedString;
  quote: CmsLocalizedString;
  featuredTitle: CmsLocalizedString;
  featuredDescription: CmsLocalizedString;
  lookbookPreviewTitle: CmsLocalizedString;
  lookbookPreviewDescription: CmsLocalizedString;
  valuesTitle: CmsLocalizedString;
  valueCraft: CmsLocalizedString;
  valueBelarus: CmsLocalizedString;
  valueStyle: CmsLocalizedString;
  valueExclusive: CmsLocalizedString;
  newsletterTitle: CmsLocalizedString;
  newsletterPlaceholder: CmsLocalizedString;
  newsletterButton: CmsLocalizedString;
  heroMedia?: CmsImageAsset;
}

export interface CmsSiteSettings {
  brandName: string;
  socialLinks: {
    instagram?: string;
    tiktok?: string;
    pinterest?: string;
  };
  contactEmail?: string;
}

export interface CmsNewsletterSubscriber {
  email: string;
  source: "home";
  createdAt: string;
}

export interface CmsContactLead {
  name: string;
  email: string;
  message: string;
  createdAt: string;
  locale: "ru" | "en" | "by";
}
