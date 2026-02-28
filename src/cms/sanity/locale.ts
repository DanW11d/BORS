import type { Locale } from "@/i18n/types";

const LOCALES: Locale[] = ["ru", "en", "by"];

export function parseLocale(value: string | null): Locale {
  if (!value) {
    return "ru";
  }

  if (LOCALES.includes(value as Locale)) {
    return value as Locale;
  }

  return "ru";
}

export interface LocalizedValue {
  ru?: string | null;
  en?: string | null;
  by?: string | null;
}

export function pickLocalizedValue(
  value: LocalizedValue | null | undefined,
  locale: Locale,
  fallback = "",
): string {
  if (!value) {
    return fallback;
  }

  const localized = value[locale];
  if (localized && localized.trim()) {
    return localized;
  }

  const fallbackOrder: Locale[] = locale === "ru" ? ["en", "by"] : ["ru", "en", "by"];
  for (const key of fallbackOrder) {
    const item = value[key];
    if (item && item.trim()) {
      return item;
    }
  }

  return fallback;
}
