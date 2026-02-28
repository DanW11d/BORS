"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/animation/reveal";
import { useCmsResource } from "@/cms/use-cms-resource";
import {
  productCards,
  type ProductCardModel,
  type ProductCategory,
} from "@/data/products";
import { useI18n } from "@/i18n/i18n-provider";

type CollectionFilter = "all" | ProductCategory;

export default function CollectionPage() {
  const { locale, messages } = useI18n();
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>("all");

  const productsResource = useCmsResource<ProductCardModel[]>({
    url: `/api/cms/products?locale=${locale}`,
    initialData: productCards,
    deps: [locale],
    extract: (payload) => {
      const safe = payload as {
        source?: "sanity" | "fallback";
        products?: ProductCardModel[];
      };

      return {
        source: safe.source ?? "fallback",
        data: safe.products?.length ? safe.products : productCards,
      };
    },
  });

  const filterItems: Array<{ id: CollectionFilter; label: string }> = [
    { id: "all", label: messages.collection.all },
    { id: "tops", label: messages.collection.tops },
    { id: "bottoms", label: messages.collection.bottoms },
    { id: "outerwear", label: messages.collection.outerwear },
    { id: "accessories", label: messages.collection.accessories },
  ];

  const visibleProducts = useMemo(() => {
    if (activeFilter === "all") {
      return productsResource.data;
    }

    return productsResource.data.filter((item) => item.category === activeFilter);
  }, [activeFilter, productsResource.data]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <section className="border border-[var(--color-border)] bg-[var(--color-panel)] p-8 sm:p-10">
          <h1 className="text-3xl font-semibold">{messages.collection.title}</h1>
          <p className="mt-4 max-w-2xl text-sm text-[var(--color-muted)]">
            {messages.collection.description}
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="space-y-5">
          <p className="text-xs tracking-[0.18em] text-[var(--color-muted)]">
            {messages.collection.helper}
          </p>
          {productsResource.source === "sanity" && (
            <p className="text-xs tracking-[0.2em] text-[var(--color-gold)]">CMS LIVE</p>
          )}
          <div className="flex flex-wrap gap-2">
            {filterItems.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`border px-4 py-2 text-sm transition ${
                  activeFilter === filter.id
                    ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProducts.map((product, index) => (
            <CollectionCard key={product.slug} product={product} index={index} />
          ))}
        </AnimatePresence>
      </section>
    </div>
  );
}

function CollectionCard({
  product,
  index,
}: {
  product: ProductCardModel;
  index: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, scale: 0.98, transition: { duration: 0.22 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group border border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden border-b border-[var(--color-border)]">
          <div
            className="absolute inset-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
            style={{
              backgroundImage: product.primaryImageUrl
                ? `url(${product.primaryImageUrl})`
                : product.primaryGradient,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            className="absolute inset-0 scale-[1.03] opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
            style={{
              backgroundImage: product.secondaryImageUrl
                ? `url(${product.secondaryImageUrl})`
                : product.secondaryGradient,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute left-3 top-3 text-xs tracking-[0.14em] text-white/80">
            {product.id}
          </div>
        </div>
        <div className="space-y-2 p-4">
          <h2 className="text-base font-medium">{product.title}</h2>
          <p className="text-sm text-[var(--color-muted)]">{product.story}</p>
        </div>
      </Link>
    </motion.article>
  );
}
