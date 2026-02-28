"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/animation/reveal";
import { useI18n } from "@/i18n/i18n-provider";

export default function AboutPage() {
  const { messages } = useI18n();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)] p-8 sm:p-10"
        >
          <motion.div
            animate={{ x: [0, 36, 0], opacity: [0.18, 0.32, 0.18] }}
            transition={{ duration: 6.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-20 top-0 h-48 w-48 rounded-full bg-[var(--color-gold)]/20 blur-3xl"
          />
          <div className="relative">
            <h1 className="text-3xl font-semibold">{messages.about.title}</h1>
            <p className="mt-4 max-w-2xl text-sm text-[var(--color-muted)]">
              {messages.about.description}
            </p>
          </div>
        </motion.section>
      </Reveal>
    </div>
  );
}
