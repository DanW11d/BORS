export type Locale = "ru" | "en" | "by";

export interface I18nMessages {
  nav: {
    home: string;
    collection: string;
    about: string;
    lookbook: string;
    contact: string;
  };
  header: {
    languageLabel: string;
    themeLabel: string;
    light: string;
    dark: string;
  };
  footer: {
    tagline: string;
    socials: string;
    copyright: string;
  };
  home: {
    heroEyebrow: string;
    title: string;
    description: string;
    ctaExplore: string;
    introTitle: string;
    introDescription: string;
    introButton: string;
    quote: string;
    featuredTitle: string;
    featuredDescription: string;
    lookbookPreviewTitle: string;
    lookbookPreviewDescription: string;
    valuesTitle: string;
    valueCraft: string;
    valueBelarus: string;
    valueStyle: string;
    valueExclusive: string;
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    cardDesignTitle: string;
    cardDesignDescription: string;
    cardPerformanceTitle: string;
    cardPerformanceDescription: string;
    cardScaleTitle: string;
    cardScaleDescription: string;
  };
  collection: {
    title: string;
    description: string;
    helper: string;
    all: string;
    tops: string;
    bottoms: string;
    outerwear: string;
    accessories: string;
  };
  about: {
    title: string;
    description: string;
  };
  lookbook: {
    title: string;
    description: string;
    stripTitle: string;
    stripDescription: string;
  };
  contact: {
    title: string;
    description: string;
  };
  product: {
    titlePrefix: string;
    description: string;
    categoryLabel: string;
    storyLabel: string;
    highlightsLabel: string;
    materials: string;
    fit: string;
    care: string;
    palette: string;
    contactButton: string;
    backButton: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
}
