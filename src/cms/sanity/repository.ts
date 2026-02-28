import "server-only";

import { lookbookFrames as fallbackLookbookFrames } from "@/data/lookbook";
import {
  getFeaturedProducts,
  getProductBySlug as getFallbackProductBySlug,
  productCards as fallbackProducts,
  type ProductCardModel,
  type ProductCategory,
} from "@/data/products";
import { MESSAGES } from "@/i18n/messages";
import type { Locale } from "@/i18n/types";
import type { HomeContent } from "@/cms/home-content";
import { sanityClient } from "@/cms/sanity/client";
import { pickLocalizedValue } from "@/cms/sanity/locale";
import {
  homePageQuery,
  lookbookFramesQuery,
  productBySlugQuery,
  productsQuery,
} from "@/cms/sanity/queries";
import type {
  SanityHomeDocument,
  SanityLookbookFrameDocument,
  SanityProductDocument,
} from "@/cms/sanity/types";
import type { LookbookFrame } from "@/data/lookbook";

type DataSource = "sanity" | "fallback";

function toCategory(value: string | undefined, fallback: ProductCategory): ProductCategory {
  if (value === "tops" || value === "bottoms" || value === "outerwear" || value === "accessories") {
    return value;
  }

  return fallback;
}

function mapHomeContent(doc: SanityHomeDocument | null, locale: Locale): HomeContent {
  const fallback = MESSAGES[locale].home;
  if (!doc) {
    return fallback;
  }

  return {
    heroEyebrow: pickLocalizedValue(doc.heroEyebrow, locale, fallback.heroEyebrow),
    title: pickLocalizedValue(doc.heroTitle, locale, fallback.title),
    description: pickLocalizedValue(doc.heroDescription, locale, fallback.description),
    ctaExplore: pickLocalizedValue(doc.heroCtaLabel, locale, fallback.ctaExplore),
    introTitle: pickLocalizedValue(doc.introTitle, locale, fallback.introTitle),
    introDescription: pickLocalizedValue(doc.introDescription, locale, fallback.introDescription),
    introButton: pickLocalizedValue(doc.introButton, locale, fallback.introButton),
    quote: pickLocalizedValue(doc.quote, locale, fallback.quote),
    featuredTitle: pickLocalizedValue(doc.featuredTitle, locale, fallback.featuredTitle),
    featuredDescription: pickLocalizedValue(
      doc.featuredDescription,
      locale,
      fallback.featuredDescription,
    ),
    lookbookPreviewTitle: pickLocalizedValue(
      doc.lookbookPreviewTitle,
      locale,
      fallback.lookbookPreviewTitle,
    ),
    lookbookPreviewDescription: pickLocalizedValue(
      doc.lookbookPreviewDescription,
      locale,
      fallback.lookbookPreviewDescription,
    ),
    valuesTitle: pickLocalizedValue(doc.valuesTitle, locale, fallback.valuesTitle),
    valueCraft: pickLocalizedValue(doc.valueCraft, locale, fallback.valueCraft),
    valueBelarus: pickLocalizedValue(doc.valueBelarus, locale, fallback.valueBelarus),
    valueStyle: pickLocalizedValue(doc.valueStyle, locale, fallback.valueStyle),
    valueExclusive: pickLocalizedValue(doc.valueExclusive, locale, fallback.valueExclusive),
    newsletterTitle: pickLocalizedValue(doc.newsletterTitle, locale, fallback.newsletterTitle),
    newsletterPlaceholder: pickLocalizedValue(
      doc.newsletterPlaceholder,
      locale,
      fallback.newsletterPlaceholder,
    ),
    newsletterButton: pickLocalizedValue(doc.newsletterButton, locale, fallback.newsletterButton),
  };
}

function mapProduct(
  doc: SanityProductDocument,
  locale: Locale,
  fallback?: ProductCardModel,
): ProductCardModel {
  const safeFallback = fallback ?? fallbackProducts[0];

  return {
    id: doc.id ?? safeFallback.id,
    slug: doc.slug ?? safeFallback.slug,
    title: pickLocalizedValue(doc.title, locale, safeFallback.title),
    category: toCategory(doc.category, safeFallback.category),
    story: pickLocalizedValue(doc.story, locale, safeFallback.story),
    descriptionLong: pickLocalizedValue(doc.description, locale, safeFallback.descriptionLong),
    highlights:
      doc.highlights?.map((item) => pickLocalizedValue(item, locale)).filter(Boolean) ??
      safeFallback.highlights,
    materials: pickLocalizedValue(doc.materials, locale, safeFallback.materials),
    fit: pickLocalizedValue(doc.fit, locale, safeFallback.fit),
    care: pickLocalizedValue(doc.care, locale, safeFallback.care),
    palette: pickLocalizedValue(doc.palette, locale, safeFallback.palette),
    featured: doc.featured ?? safeFallback.featured,
    order: doc.order ?? safeFallback.order,
    primaryImageUrl: doc.primaryImageUrl,
    secondaryImageUrl: doc.secondaryImageUrl,
    primaryGradient: safeFallback.primaryGradient,
    secondaryGradient: safeFallback.secondaryGradient,
  };
}

function mapLookbookFrame(
  doc: SanityLookbookFrameDocument,
  locale: Locale,
  fallback: LookbookFrame,
): LookbookFrame {
  return {
    id: doc.id ?? fallback.id,
    title: pickLocalizedValue(doc.title, locale, fallback.title),
    subtitle: pickLocalizedValue(doc.subtitle, locale, fallback.subtitle),
    order: doc.order ?? fallback.order,
    imageUrl: doc.imageUrl,
    gradient: fallback.gradient,
  };
}

export async function getHomeContent(
  locale: Locale,
): Promise<{ source: DataSource; content: HomeContent }> {
  if (!sanityClient) {
    return { source: "fallback", content: mapHomeContent(null, locale) };
  }

  try {
    const homeDoc = await sanityClient.fetch<SanityHomeDocument | null>(homePageQuery);
    return { source: "sanity", content: mapHomeContent(homeDoc, locale) };
  } catch {
    return { source: "fallback", content: mapHomeContent(null, locale) };
  }
}

export async function getProducts(
  locale: Locale,
): Promise<{ source: DataSource; products: ProductCardModel[] }> {
  if (!sanityClient) {
    return { source: "fallback", products: fallbackProducts };
  }

  try {
    const docs = await sanityClient.fetch<SanityProductDocument[]>(productsQuery);
    const products = docs.map((doc) =>
      mapProduct(doc, locale, getFallbackProductBySlug(doc.slug ?? "")),
    );
    return { source: "sanity", products };
  } catch {
    return { source: "fallback", products: fallbackProducts };
  }
}

export async function getFeaturedProductsFromCms(
  locale: Locale,
): Promise<{ source: DataSource; products: ProductCardModel[] }> {
  const result = await getProducts(locale);
  if (result.source === "fallback") {
    return { source: "fallback", products: getFeaturedProducts(4) };
  }

  return {
    source: "sanity",
    products: result.products
      .filter((item) => item.featured)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, 4),
  };
}

export async function getProductBySlugFromCms(
  slug: string,
  locale: Locale,
): Promise<{ source: DataSource; product: ProductCardModel | null }> {
  if (!sanityClient) {
    return { source: "fallback", product: getFallbackProductBySlug(slug) ?? null };
  }

  try {
    const doc = await sanityClient.fetch<SanityProductDocument | null>(productBySlugQuery, {
      slug,
    });
    if (!doc) {
      return { source: "sanity", product: null };
    }

    return {
      source: "sanity",
      product: mapProduct(doc, locale, getFallbackProductBySlug(slug)),
    };
  } catch {
    return { source: "fallback", product: getFallbackProductBySlug(slug) ?? null };
  }
}

export async function getLookbookFramesFromCms(
  locale: Locale,
): Promise<{ source: DataSource; frames: LookbookFrame[] }> {
  if (!sanityClient) {
    return { source: "fallback", frames: fallbackLookbookFrames };
  }

  try {
    const docs = await sanityClient.fetch<SanityLookbookFrameDocument[]>(lookbookFramesQuery);
    const frames = docs.map((doc, index) =>
      mapLookbookFrame(doc, locale, fallbackLookbookFrames[index % fallbackLookbookFrames.length]),
    );
    return { source: "sanity", frames };
  } catch {
    return { source: "fallback", frames: fallbackLookbookFrames };
  }
}
