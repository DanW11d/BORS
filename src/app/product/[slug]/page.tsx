"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useParams } from "next/navigation";
import { Reveal } from "@/components/animation/reveal";
import { getProductBySlug, type ProductCardModel } from "@/data/products";
import { useI18n } from "@/i18n/i18n-provider";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const { locale, messages } = useI18n();
  const { scrollY } = useScroll();
  const imagesY = useTransform(scrollY, [0, 700], [0, 46]);
  const fallbackProduct = getProductBySlug(params.slug) ?? null;
  const [product, setProduct] = useState<ProductCardModel | null>(fallbackProduct);
  const [source, setSource] = useState<"sanity" | "fallback">("fallback");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/cms/product/${params.slug}?locale=${locale}`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          },
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload = (await response.json()) as {
          source?: "sanity" | "fallback";
          product?: ProductCardModel | null;
        };

        setSource(payload.source ?? "fallback");
        setProduct(payload.product ?? fallbackProduct);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setSource("fallback");
          setProduct(fallbackProduct);
        }
      } finally {
        setLoading(false);
      }
    }

    run();

    return () => {
      controller.abort();
    };
  }, [params.slug, locale, fallbackProduct]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="border border-[var(--color-border)] bg-[var(--color-panel)] p-8 sm:p-10">
          <h1 className="text-3xl font-semibold">{messages.product.notFoundTitle}</h1>
          <p className="mt-4 max-w-2xl text-sm text-[var(--color-muted)]">
            {messages.product.notFoundDescription}
          </p>
          <Link
            href="/collection"
            className="mt-6 inline-flex border border-[var(--color-gold)] px-5 py-2.5 text-sm text-[var(--color-gold)] transition hover:bg-[var(--color-gold)] hover:text-black"
          >
            {messages.product.backButton}
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <motion.section style={{ y: imagesY }} className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] border border-[var(--color-border)]"
            style={{
              backgroundImage: product.primaryImageUrl
                ? `url(${product.primaryImageUrl})`
                : product.primaryGradient,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] border border-[var(--color-border)]"
            style={{
              backgroundImage: product.secondaryImageUrl
                ? `url(${product.secondaryImageUrl})`
                : product.secondaryGradient,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </motion.section>
      </Reveal>

      <Reveal>
        <section className="border border-[var(--color-border)] bg-[var(--color-panel)] p-8 sm:p-10">
          {source === "sanity" && !loading && (
            <p className="mb-2 text-xs tracking-[0.2em] text-[var(--color-gold)]">CMS LIVE</p>
          )}
          <p className="text-xs tracking-[0.16em] text-[var(--color-muted)]">
            {messages.product.categoryLabel}: {product.category.toUpperCase()}
          </p>
          <h1 className="mt-2 text-4xl font-semibold">
            {messages.product.titlePrefix}: {product.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm text-[var(--color-muted)]">
            {product.descriptionLong}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex border border-[var(--color-gold)] px-5 py-2.5 text-sm text-[var(--color-gold)] transition hover:bg-[var(--color-gold)] hover:text-black"
            >
              {messages.product.contactButton}
            </Link>
            <Link
              href="/collection"
              className="inline-flex border border-[var(--color-border-strong)] px-5 py-2.5 text-sm transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              {messages.product.backButton}
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <article className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">{messages.product.storyLabel}</h2>
            <p className="mt-3 text-sm text-[var(--color-muted)]">{product.story}</p>

            <h3 className="mt-6 text-lg font-medium">{messages.product.highlightsLabel}</h3>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <aside className="grid gap-3">
            <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
              <p className="text-xs tracking-[0.12em] text-[var(--color-muted)]">
                {messages.product.materials}
              </p>
              <p className="mt-2 text-sm">{product.materials}</p>
            </div>
            <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
              <p className="text-xs tracking-[0.12em] text-[var(--color-muted)]">
                {messages.product.fit}
              </p>
              <p className="mt-2 text-sm">{product.fit}</p>
            </div>
            <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
              <p className="text-xs tracking-[0.12em] text-[var(--color-muted)]">
                {messages.product.care}
              </p>
              <p className="mt-2 text-sm">{product.care}</p>
            </div>
            <div className="border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
              <p className="text-xs tracking-[0.12em] text-[var(--color-muted)]">
                {messages.product.palette}
              </p>
              <p className="mt-2 text-sm">{product.palette}</p>
            </div>
          </aside>
        </section>
      </Reveal>
    </div>
  );
}
