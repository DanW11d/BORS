import type { I18nMessages, Locale } from "@/i18n/types";

export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALES: readonly Locale[] = ["ru", "en", "by"];
export const STORAGE_LOCALE_KEY = "bors.locale";

export const MESSAGES: Record<Locale, I18nMessages> = {
  ru: {
    nav: {
      home: "Glavnaya",
      collection: "Kollektsiya",
      about: "O Brende",
      lookbook: "Lukbuk",
      contact: "Kontakty",
    },
    header: {
      languageLabel: "Yazyk",
      themeLabel: "Tema",
      light: "Svetlaya",
      dark: "Temnaya",
    },
    footer: {
      tagline: "Premium fashion vitrina brenda.",
      socials: "Instagram / TikTok / Pinterest",
      copyright: "© 2025 BORS. Vse prava zashchishcheny.",
    },
    home: {
      heroEyebrow: "Premium Fashion Brand",
      title: "Premium Fashion Brand",
      description:
        "BORS creates a status silhouette with cinematic visuals and precise details.",
      ctaExplore: "Smotret Kollektsiyu",
      introTitle: "Identichnost brenda",
      introDescription:
        "BORS soedinyaet arhitekturnuyu formu, takt ilnyye materialy i premium podachu. Kazhdyy obraz postroen na balanse sily i sderzhannosti.",
      introButton: "O Brende",
      quote:
        "Roskosh cherez sderzhannost: nichego lishnego, tolko harakter i forma.",
      featuredTitle: "Khity Kollektsii",
      featuredDescription:
        "Klyuchevye obrazy sezone: kontur, tekstura i silnyy vizualnyy ritm.",
      lookbookPreviewTitle: "Lookbook Preview",
      lookbookPreviewDescription:
        "Gorizontalnaya lenta kadrov s cinematic nastroyeniem i glubokim kontrastom.",
      valuesTitle: "Tsennosti Branda",
      valueCraft: "Kachestvo materialov i posadki",
      valueBelarus: "Belarus heritage i identichnost",
      valueStyle: "Sovremennyy statusnyy stil",
      valueExclusive: "Ogranichennye capsule dropy",
      newsletterTitle: "Zakrytye release i anonsy",
      newsletterPlaceholder: "Vash email",
      newsletterButton: "Podpisatsya",
      cardDesignTitle: "Visual Direction",
      cardDesignDescription: "Prada + Mercedes visual language.",
      cardPerformanceTitle: "Performance",
      cardPerformanceDescription: "Architecture prepared for PageSpeed target.",
      cardScaleTitle: "Scalability",
      cardScaleDescription: "Routes and layout are ready for CMS integration.",
    },
    collection: {
      title: "Kollektsiya",
      description:
        "Vitrina modeley s storytelling-opisaniyami i fokusom na obraz.",
      helper: "Filtry po kategoriyam",
      all: "Vse",
      tops: "Verkh",
      bottoms: "Niz",
      outerwear: "Verkhnyaya Odezhda",
      accessories: "Aksessuary",
    },
    about: {
      title: "O Brende",
      description:
        "Istoriya brenda, filosofiya i svyaz s belarus estetikoy premium-urovnya.",
    },
    lookbook: {
      title: "Lukbuk",
      description:
        "Polnoekrannye kadry i uverennye perehody dlya prezentatsii mood kolektsii.",
      stripTitle: "Cinematic Strip",
      stripDescription:
        "Gorizontalnyy swipe s bolshimi kadrami v dukhe Apple + Mercedes.",
    },
    contact: {
      title: "Kontakty",
      description:
        "Forma obratnoy svyazi, social links i kontakti showrooma.",
    },
    product: {
      titlePrefix: "Tovar",
      description: "Detalnaya stranitsa tovara s budushchim kontentom iz CMS.",
      categoryLabel: "Kategoriya",
      storyLabel: "Istoriya modely",
      highlightsLabel: "Klyuchevye aktsenty",
      materials: "Materialy",
      fit: "Posadka",
      care: "Ukhod",
      palette: "Palitra",
      contactButton: "Svyazatsya so stylistom",
      backButton: "Vernutsya v Kollektsiyu",
      notFoundTitle: "Tovar ne nayden",
      notFoundDescription:
        "Eta model poka otsutstvuet ili slug ukazan neverno. Proverte kollektsiyu.",
    },
  },
  en: {
    nav: {
      home: "Home",
      collection: "Collection",
      about: "About",
      lookbook: "Lookbook",
      contact: "Contact",
    },
    header: {
      languageLabel: "Language",
      themeLabel: "Theme",
      light: "Light",
      dark: "Dark",
    },
    footer: {
      tagline: "Premium fashion brand showcase.",
      socials: "Instagram / TikTok / Pinterest",
      copyright: "© 2025 BORS. All rights reserved.",
    },
    home: {
      heroEyebrow: "Premium Fashion Brand",
      title: "Premium Fashion Brand",
      description:
        "BORS creates a status silhouette with cinematic visuals and precise details.",
      ctaExplore: "Explore Collection",
      introTitle: "Brand Identity",
      introDescription:
        "BORS blends architectural form, tactile materials, and premium presentation. Each look is built on restraint and confident structure.",
      introButton: "About Brand",
      quote:
        "Luxury through restraint: nothing excessive, only character and form.",
      featuredTitle: "Collection Highlights",
      featuredDescription:
        "Core silhouettes of the season: contour, texture, and visual rhythm.",
      lookbookPreviewTitle: "Lookbook Preview",
      lookbookPreviewDescription:
        "Horizontal image stream with cinematic atmosphere and deep contrast.",
      valuesTitle: "Brand Values",
      valueCraft: "Craft quality and construction",
      valueBelarus: "Belarus heritage and identity",
      valueStyle: "Modern status-driven style",
      valueExclusive: "Limited capsule drops",
      newsletterTitle: "Private drops and updates",
      newsletterPlaceholder: "Your email",
      newsletterButton: "Subscribe",
      cardDesignTitle: "Design direction",
      cardDesignDescription: "Prada + Mercedes visual language.",
      cardPerformanceTitle: "Performance",
      cardPerformanceDescription: "Architecture prepared for PageSpeed target.",
      cardScaleTitle: "Scalability",
      cardScaleDescription: "Routes and layout are ready for CMS integration.",
    },
    collection: {
      title: "Collection",
      description:
        "Showcase grid with storytelling product copy and image-first presentation.",
      helper: "Filter by category",
      all: "All",
      tops: "Tops",
      bottoms: "Bottoms",
      outerwear: "Outerwear",
      accessories: "Accessories",
    },
    about: {
      title: "About",
      description:
        "Brand story, philosophy, and connection to Belarus identity and form.",
    },
    lookbook: {
      title: "Lookbook",
      description:
        "Fullscreen visual narrative with cinematic transitions and controlled pace.",
      stripTitle: "Cinematic Strip",
      stripDescription:
        "Horizontal swipe section inspired by Apple precision and Mercedes mood.",
    },
    contact: {
      title: "Contact",
      description: "Contact form, social links, and showroom details.",
    },
    product: {
      titlePrefix: "Product",
      description: "Product detail page placeholder integrated with CMS content.",
      categoryLabel: "Category",
      storyLabel: "Product Story",
      highlightsLabel: "Highlights",
      materials: "Materials",
      fit: "Fit",
      care: "Care",
      palette: "Palette",
      contactButton: "Contact Stylist",
      backButton: "Back to Collection",
      notFoundTitle: "Product not found",
      notFoundDescription:
        "This item is unavailable or the slug is incorrect. Please review the collection.",
    },
  },
  by: {
    nav: {
      home: "Halounaya",
      collection: "Kalektsyya",
      about: "Pra Brend",
      lookbook: "Lukbuk",
      contact: "Kantakty",
    },
    header: {
      languageLabel: "Mova",
      themeLabel: "Tema",
      light: "Svetlaya",
      dark: "Temnaya",
    },
    footer: {
      tagline: "Premium fashion vitryna brenda.",
      socials: "Instagram / TikTok / Pinterest",
      copyright: "© 2025 BORS. Use prava abaronyeny.",
    },
    home: {
      heroEyebrow: "Premium Fashion Brand",
      title: "Premium Fashion Brand",
      description:
        "BORS stvarae statusny siluet z cinematic vizualam i dakladnymi detaljami.",
      ctaExplore: "Glyadzet Kalektsyyu",
      introTitle: "Identychnasc brenda",
      introDescription:
        "BORS ab'yadnouvae arhitekturnuyu formu, taktilnyya materialy i premium padachu. Kozhny vobraz padtrymlivae balans sily i sterzhanastsi.",
      introButton: "Pra Brend",
      quote:
        "Roskosh praz sterzhanasc: nichega lishnyaga, tolki kharakter i forma.",
      featuredTitle: "Khity Kalektsyyi",
      featuredDescription:
        "Asnounyya vobrazy sezona: kontur, tekstura i vizualny rytm.",
      lookbookPreviewTitle: "Lookbook Preview",
      lookbookPreviewDescription:
        "Garyzantalnaya stuzhka kadrau z cinematic atmosferay i glubokim kanttrastam.",
      valuesTitle: "Kashturnastsi Branda",
      valueCraft: "Yakasci materialau i pasadki",
      valueBelarus: "Belarus heritage i identychnasc",
      valueStyle: "Suchasny statusny stil",
      valueExclusive: "Abmezhavanyya capsule dropy",
      newsletterTitle: "Zakrytyya release i anonsy",
      newsletterPlaceholder: "Vash email",
      newsletterButton: "Padpisacca",
      cardDesignTitle: "Visual Direction",
      cardDesignDescription: "Prada + Mercedes visual language.",
      cardPerformanceTitle: "Performance",
      cardPerformanceDescription: "Architecture prepared for PageSpeed target.",
      cardScaleTitle: "Scalability",
      cardScaleDescription: "Routes and layout are ready for CMS integration.",
    },
    collection: {
      title: "Kalektsyya",
      description:
        "Vitryna modeley sa storytelling-apisannyami i fokusam na vobraz.",
      helper: "Filtry pa kategoriyakh",
      all: "Use",
      tops: "Verkh",
      bottoms: "Niz",
      outerwear: "Verkhnyaya Adeckha",
      accessories: "Aksesuary",
    },
    about: {
      title: "Pra Brend",
      description:
        "Historyya brenda, filosofiya i suvjaz z belarus estetykay premium-uzrounyu.",
    },
    lookbook: {
      title: "Lukbuk",
      description:
        "Pounekarnnyya kadry i uverenyya perakhody dlya prezentatsyi mood kalektsyyi.",
      stripTitle: "Cinematic Strip",
      stripDescription:
        "Garyzantalny swipe z bolshymi kadrami u styli Apple + Mercedes.",
    },
    contact: {
      title: "Kantakty",
      description: "Forma suvyazi, social links i kantakty showrooma.",
    },
    product: {
      titlePrefix: "Tavar",
      description: "Detalnaya staronka tavara z buduchym kontentam z CMS.",
      categoryLabel: "Kategoriya",
      storyLabel: "Historyya modeli",
      highlightsLabel: "Asnounyya aktsenty",
      materials: "Materialy",
      fit: "Pasadka",
      care: "Doglyad",
      palette: "Palitra",
      contactButton: "Suvyaz sa stylistam",
      backButton: "Varnutstsa u Kalektsyyu",
      notFoundTitle: "Tavar ne znaydzeny",
      notFoundDescription:
        "Hetaya model adsutnichae albo slug paznachany niaverna. Praverce kalektsyyu.",
    },
  },
};

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function localeToHtmlLang(locale: Locale): string {
  if (locale === "by") {
    return "be";
  }

  return locale;
}
