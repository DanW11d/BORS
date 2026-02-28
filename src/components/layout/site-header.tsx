"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteNav } from "@/config/site";
import { LOCALES } from "@/i18n/messages";
import { useI18n } from "@/i18n/i18n-provider";
import { useTheme } from "@/theme/theme-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, messages, setLocale } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-header)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-lg font-semibold tracking-[0.2em] transition-colors hover:text-[var(--color-gold)]"
          >
            BORS
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            {siteNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[var(--color-gold)]"
              >
                {messages.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 text-xs text-[var(--color-muted)] md:flex">
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">{messages.header.languageLabel}:</span>
              {LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`border px-2 py-1 transition ${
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

            <div className="flex items-center gap-2">
              <span>{messages.header.themeLabel}:</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="border border-[var(--color-border)] px-2 py-1 transition hover:border-[var(--color-border-strong)]"
                aria-label="Toggle color theme"
              >
                {theme === "light" ? messages.header.dark : messages.header.light}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-border)] text-[var(--color-text)] transition hover:border-[var(--color-border-strong)] md:hidden"
          >
            <span className="sr-only">Open menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-[var(--color-surface)]/95 backdrop-blur-xl"
            />

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col px-6 pb-8 pt-6"
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-semibold tracking-[0.2em] transition-colors hover:text-[var(--color-gold)]"
                >
                  BORS
                </Link>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-border)] text-lg text-[var(--color-text)] transition hover:border-[var(--color-border-strong)]"
                >
                  X
                </button>
              </div>

              <nav className="mt-16 flex flex-1 flex-col items-center justify-center gap-8 text-xl tracking-[0.12em]">
                {siteNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`transition-colors hover:text-[var(--color-gold)] ${
                      pathname === item.href ? "text-[var(--color-gold)]" : ""
                    }`}
                  >
                    {messages.nav[item.key]}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 space-y-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)]">
                <div className="flex items-center justify-between gap-4">
                  <span>{messages.header.languageLabel}:</span>
                  <div className="flex gap-2">
                    {LOCALES.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={`border px-2 py-1 transition ${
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

                <div className="flex items-center justify-between gap-4">
                  <span>{messages.header.themeLabel}:</span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="border border-[var(--color-border)] px-2 py-1 transition hover:border-[var(--color-border-strong)]"
                    aria-label="Toggle color theme"
                  >
                    {theme === "light" ? messages.header.dark : messages.header.light}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
