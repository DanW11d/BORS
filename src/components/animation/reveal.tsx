"use client";

import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  variant?: "fade-up" | "cinematic";
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  variant = "cinematic",
}: RevealProps) {
  const initial =
    variant === "cinematic"
      ? { opacity: 0, y, scale: 0.985, filter: "blur(6px)" }
      : { opacity: 0, y };
  const animate =
    variant === "cinematic"
      ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.86, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
