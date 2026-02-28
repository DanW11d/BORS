import type { LocalizedValue } from "@/cms/sanity/locale";

export interface SanityHomeDocument {
  heroEyebrow?: LocalizedValue;
  heroTitle?: LocalizedValue;
  heroDescription?: LocalizedValue;
  heroCtaLabel?: LocalizedValue;
  introTitle?: LocalizedValue;
  introDescription?: LocalizedValue;
  introButton?: LocalizedValue;
  quote?: LocalizedValue;
  featuredTitle?: LocalizedValue;
  featuredDescription?: LocalizedValue;
  lookbookPreviewTitle?: LocalizedValue;
  lookbookPreviewDescription?: LocalizedValue;
  valuesTitle?: LocalizedValue;
  valueCraft?: LocalizedValue;
  valueBelarus?: LocalizedValue;
  valueStyle?: LocalizedValue;
  valueExclusive?: LocalizedValue;
  newsletterTitle?: LocalizedValue;
  newsletterPlaceholder?: LocalizedValue;
  newsletterButton?: LocalizedValue;
}

export interface SanityProductDocument {
  id?: string;
  slug?: string;
  category?: string;
  title?: LocalizedValue;
  story?: LocalizedValue;
  description?: LocalizedValue;
  highlights?: LocalizedValue[];
  materials?: LocalizedValue;
  fit?: LocalizedValue;
  care?: LocalizedValue;
  palette?: LocalizedValue;
  featured?: boolean;
  order?: number;
  primaryImageUrl?: string;
  secondaryImageUrl?: string;
}

export interface SanityLookbookFrameDocument {
  id?: string;
  title?: LocalizedValue;
  subtitle?: LocalizedValue;
  order?: number;
  imageUrl?: string;
}
