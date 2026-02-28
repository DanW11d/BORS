"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/animation/reveal";
import { useCmsResource } from "@/cms/use-cms-resource";
import { lookbookFrames } from "@/data/lookbook";
import { useI18n } from "@/i18n/i18n-provider";

export default function LookbookPage() {
  const { locale, messages } = useI18n();
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 1100], [0, 120]);
  const heroScale = useTransform(scrollY, [0, 820], [1, 1.06]);
  const heroOpacity = useTransform(scrollY, [0, 620], [1, 0.88]);

  const framesResource = useCmsResource<typeof lookbookFrames>({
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

  const frames = framesResource.data;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden border border-[var(--color-border)]">
        <motion.div
          className="absolute inset-0"
          style={{
            y: parallax,
            scale: heroScale,
            opacity: heroOpacity,
            backgroundImage:
              "linear-gradient(145deg, #121212 0%, #1a1a1a 42%, #332d24 100%)",
          }}
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 p-8 text-white sm:p-10 lg:p-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.3em] text-[var(--color-gold)]"
          >
            LOOKBOOK
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-4xl font-semibold sm:text-5xl"
          >
            {messages.lookbook.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base"
          >
            {messages.lookbook.description}
          </motion.p>
        </div>
      </section>

      <Reveal>
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold">{messages.lookbook.stripTitle}</h2>
            {framesResource.source === "sanity" && (
              <p className="text-xs tracking-[0.2em] text-[var(--color-gold)]">CMS LIVE</p>
            )}
            <p className="max-w-2xl text-sm text-[var(--color-muted)]">
              {messages.lookbook.stripDescription}
            </p>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {frames.map((frame, index) => (
              <motion.article
                key={frame.id}
                initial={{ opacity: 0, x: 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4, scale: 1.01 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.07, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="min-w-[86vw] snap-start border border-[var(--color-border)] sm:min-w-[66vw] lg:min-w-[48vw]"
              >
                <div
                  className="flex aspect-[16/10] items-end bg-cover bg-center p-5"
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

      <section className="grid gap-5 md:grid-cols-2">
        {frames.slice(0, 4).map((frame, index) => (
          <motion.article
            key={`${frame.id}-grid`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: Math.min(index * 0.06, 0.3),
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <div
              className="aspect-[4/3] border-b border-[var(--color-border)]"
              style={{
                backgroundImage: frame.imageUrl ? `url(${frame.imageUrl})` : frame.gradient,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="p-5">
              <h3 className="text-lg font-medium">{frame.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{frame.subtitle}</p>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
