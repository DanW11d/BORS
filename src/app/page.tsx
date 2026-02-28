"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/animation/reveal";
import { useCmsResource } from "@/cms/use-cms-resource";
import type { HomeContent } from "@/cms/home-content";
import { lookbookFrames } from "@/data/lookbook";
import { getFeaturedProducts, type ProductCardModel } from "@/data/products";
import { useI18n } from "@/i18n/i18n-provider";

const brandLetters = ["B", "O", "R", "S"];

export default function HomePage() {
  const { locale, messages } = useI18n();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 130]);
  const glowY = useTransform(scrollY, [0, 700], [0, -55]);
  const heroScale = useTransform(scrollY, [0, 900], [1, 1.08]);
  const heroOpacity = useTransform(scrollY, [0, 620], [1, 0.86]);
  const titleY = useTransform(scrollY, [0, 520], [0, 42]);
  const overlayOpacity = useTransform(scrollY, [0, 900], [0.32, 0.54]);
  const [email, setEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<"idle" | "error" | "success">(
    "idle",
  );

  const fallbackHomeContent: HomeContent = {
    heroEyebrow: messages.home.heroEyebrow,
    title: messages.home.title,
    description: messages.home.description,
    ctaExplore: messages.home.ctaExplore,
    introTitle: messages.home.introTitle,
    introDescription: messages.home.introDescription,
    introButton: messages.home.introButton,
    quote: messages.home.quote,
    featuredTitle: messages.home.featuredTitle,
    featuredDescription: messages.home.featuredDescription,
    lookbookPreviewTitle: messages.home.lookbookPreviewTitle,
    lookbookPreviewDescription: messages.home.lookbookPreviewDescription,
    valuesTitle: messages.home.valuesTitle,
    valueCraft: messages.home.valueCraft,
    valueBelarus: messages.home.valueBelarus,
    valueStyle: messages.home.valueStyle,
    valueExclusive: messages.home.valueExclusive,
    newsletterTitle: messages.home.newsletterTitle,
    newsletterPlaceholder: messages.home.newsletterPlaceholder,
    newsletterButton: messages.home.newsletterButton,
  };

  const homeResource = useCmsResource<HomeContent>({
    url: `/api/cms/home?locale=${locale}`,
    initialData: fallbackHomeContent,
    deps: [locale],
    extract: (payload) => {
      const safe = payload as {
        source?: "sanity" | "fallback";
        content?: HomeContent;
      };

      return {
        source: safe.source ?? "fallback",
        data: safe.content ?? fallbackHomeContent,
      };
    },
  });

  const featuredProductsResource = useCmsResource<ProductCardModel[]>({
    url: `/api/cms/products?locale=${locale}&featured=1`,
    initialData: getFeaturedProducts(4),
    deps: [locale],
    extract: (payload) => {
      const safe = payload as {
        source?: "sanity" | "fallback";
        products?: ProductCardModel[];
      };

      return {
        source: safe.source ?? "fallback",
        data: safe.products?.length ? safe.products : getFeaturedProducts(4),
      };
    },
  });

  const lookbookResource = useCmsResource<typeof lookbookFrames>({
    url: `/api/cms/lookbook?locale=${locale}`,
    initialData: lookbookFrames,
    deps: [locale],
    extract: (payload) => {
      const safe = payload as {
        source?: "sanity" | "fallback";
        frames?: typeof lookbookFrames;
      };

      return {
        source: safe.source ?? "fallback",
        data: safe.frames?.length ? safe.frames : lookbookFrames,
      };
    },
  });

  const home = homeResource.data;
  const featuredProducts = featuredProductsResource.data.slice(0, 4);
  const previewFrames = lookbookResource.data.slice(0, 4);

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);

    if (!valid) {
      setNewsletterState("error");
      return;
    }

    setNewsletterState("success");
    setEmail("");
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative min-h-[78svh] overflow-hidden border border-[var(--color-border)]">
        <motion.div
          className="absolute inset-0"
          style={{
            y: heroY,
            scale: heroScale,
            opacity: heroOpacity,
            backgroundImage:
              "linear-gradient(145deg, #0f0f0f 0%, #1a1a1a 38%, #2f2b24 78%, #191919 100%)",
          }}
        />
        <motion.div
            className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-[var(--color-gold)]/20 blur-3xl"
          style={{ y: glowY }}
        />
        <motion.div className="absolute inset-0 bg-black/35" style={{ opacity: overlayOpacity }} />

        <div className="relative z-10 flex min-h-[78svh] flex-col justify-end p-6 text-white sm:p-10">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.3em] text-[var(--color-gold)]"
          >
            {home.heroEyebrow}
          </motion.p>

          <motion.h1
            style={{ y: titleY }}
            className="mt-3 flex flex-wrap gap-1 text-5xl font-semibold leading-tight sm:text-7xl"
          >
            {brandLetters.map((letter, index) => (
              <motion.span
                key={letter}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.08 + index * 0.08,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base"
          >
            {home.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <Link
              href="/collection"
              className="inline-flex border border-[var(--color-gold)] px-6 py-3 text-sm text-[var(--color-gold)] transition hover:bg-[var(--color-gold)] hover:text-black"
            >
              {home.ctaExplore}
            </Link>
          </motion.div>
        </div>
      </section>

      <Reveal>
        <section className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">{home.introTitle}</h2>
            <p className="mt-4 max-w-xl text-sm text-[var(--color-muted)] sm:text-base">
              {home.introDescription}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex border border-[var(--color-border-strong)] px-5 py-2.5 text-sm transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              {home.introButton}
            </Link>
          </div>

          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
            <h3 className="text-xl font-semibold">{home.newsletterTitle}</h3>
            <form className="mt-5 flex flex-col gap-3" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={home.newsletterPlaceholder}
                className="h-11 border border-[var(--color-border)] bg-transparent px-4 text-sm outline-none transition focus:border-[var(--color-gold)]"
                aria-label={home.newsletterPlaceholder}
              />
              <button
                type="submit"
                className="h-11 border border-[var(--color-gold)] text-sm text-[var(--color-gold)] transition hover:bg-[var(--color-gold)] hover:text-black"
              >
                {home.newsletterButton}
              </button>
            </form>
            {newsletterState === "error" && (
              <p className="mt-3 text-sm text-red-500">
                Email format is invalid. Please check and try again.
              </p>
            )}
            {newsletterState === "success" && (
              <p className="mt-3 text-sm text-[var(--color-gold)]">
                Thank you. You are subscribed to updates.
              </p>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border border-[var(--color-border)] bg-[var(--color-panel)] px-6 py-10 sm:px-10">
          <p className="text-center text-xl leading-relaxed text-[var(--color-text)] sm:text-2xl">
            {home.quote}
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="grid gap-4 md:grid-cols-3">
          <motion.article
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
          >
            <h3 className="text-lg font-medium">{messages.home.cardDesignTitle}</h3>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {messages.home.cardDesignDescription}
            </p>
          </motion.article>

          <motion.article
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
            className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
          >
            <h3 className="text-lg font-medium">{messages.home.cardPerformanceTitle}</h3>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {messages.home.cardPerformanceDescription}
            </p>
          </motion.article>

          <motion.article
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
          >
            <h3 className="text-lg font-medium">{messages.home.cardScaleTitle}</h3>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {messages.home.cardScaleDescription}
            </p>
          </motion.article>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold">{home.featuredTitle}</h2>
            {featuredProductsResource.source === "sanity" && (
              <p className="text-xs tracking-[0.2em] text-[var(--color-gold)]">CMS LIVE</p>
            )}
            <p className="max-w-2xl text-sm text-[var(--color-muted)]">
              {home.featuredDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <Link href={`/product/${item.slug}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden border-b border-[var(--color-border)]">
                    <div
                      className="absolute inset-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                      style={{
                        backgroundImage: item.primaryImageUrl
                          ? `url(${item.primaryImageUrl})`
                          : item.primaryGradient,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div
                      className="absolute inset-0 scale-[1.03] opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
                      style={{
                        backgroundImage: item.secondaryImageUrl
                          ? `url(${item.secondaryImageUrl})`
                          : item.secondaryGradient,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="absolute left-3 top-3 text-xs tracking-[0.16em] text-white/80">
                      {item.id}
                    </div>
                  </div>
                  <div className="space-y-2 p-4">
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="text-sm text-[var(--color-muted)]">{item.story}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold">{home.lookbookPreviewTitle}</h2>
            <p className="max-w-2xl text-sm text-[var(--color-muted)]">
              {home.lookbookPreviewDescription}
            </p>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {previewFrames.map((frame, index) => (
              <motion.article
                key={frame.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4, scale: 1.01 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-[78vw] snap-start border border-[var(--color-border)] sm:min-w-[58vw] lg:min-w-[42vw]"
              >
                <div
                  className="flex aspect-[4/3] items-end bg-cover bg-center p-5"
                  style={{
                    backgroundImage: frame.imageUrl ? `url(${frame.imageUrl})` : frame.gradient,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div>
                    <h3 className="text-xl font-semibold text-white">{frame.title}</h3>
                    <p className="mt-1 text-sm text-white/75">{frame.subtitle}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">{home.valuesTitle}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border border-[var(--color-border)] bg-[var(--color-panel-strong)] p-4 text-sm">
                {home.valueCraft}
              </div>
              <div className="border border-[var(--color-border)] bg-[var(--color-panel-strong)] p-4 text-sm">
                {home.valueBelarus}
              </div>
              <div className="border border-[var(--color-border)] bg-[var(--color-panel-strong)] p-4 text-sm">
                {home.valueStyle}
              </div>
              <div className="border border-[var(--color-border)] bg-[var(--color-panel-strong)] p-4 text-sm">
                {home.valueExclusive}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
