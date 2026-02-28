"use client";

import Link from "next/link";
import { siteNav } from "@/config/site";
import { LOCALES } from "@/i18n/messages";
import { useI18n } from "@/i18n/i18n-provider";

export function SiteFooter() {
  const { locale, messages, setLocale } = useI18n();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-[0.2em]">BORS</p>
          <p className="mt-3 text-sm text-[var(--color-muted)]">{messages.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          {siteNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[var(--color-gold)]"
            >
              {messages.nav[item.key]}
            </Link>
          ))}
        </div>

        <div className="text-sm text-[var(--color-muted)]">
          <p>{messages.footer.socials}</p>
          <p className="mt-3">{messages.footer.copyright}</p>
          <div className="mt-4 flex gap-2">
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`border px-2 py-1 text-xs transition ${
                  locale === code
                    ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                }`}
                aria-label={`Set language ${code.toUpperCase()}`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
