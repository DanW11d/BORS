"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const PRELOADER_STORAGE_KEY = "bors.preloader.v1";
const PRELOADER_DURATION_MS = 1500;
const brandLetters = ["B", "O", "R", "S"];

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const wasShown = window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";

    if (wasShown) {
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
      setIsVisible(false);
      document.body.style.overflow = previousOverflow;
    }, PRELOADER_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] overflow-hidden bg-[#0a0a0a] text-white"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1], opacity: [0.24, 0.36, 0.24] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[58vw] w-[58vw] max-h-[680px] max-w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(201,168,76,0.28)_0%,_rgba(201,168,76,0)_65%)] blur-2xl"
          />

          <div className="relative flex h-full flex-col items-center justify-center px-6">
            <div className="flex gap-1 text-5xl font-semibold tracking-[0.28em] sm:text-7xl">
              {brandLetters.map((letter, index) => (
                <motion.span
                  key={letter}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.62,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-5 text-xs tracking-[0.26em] text-white/65"
            >
              PREMIUM FASHION EXPERIENCE
            </motion.p>

            <div className="mt-10 h-px w-full max-w-xs overflow-hidden bg-white/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[var(--color-gold)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
