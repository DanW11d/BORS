"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const interactiveSelector =
  "a, button, input, textarea, select, [role='button'], [data-cursor='interactive']";

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return Boolean(target.closest(interactiveSelector));
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const dotX = useSpring(-200, { stiffness: 1100, damping: 52, mass: 0.2 });
  const dotY = useSpring(-200, { stiffness: 1100, damping: 52, mass: 0.2 });
  const ringX = useSpring(-200, { stiffness: 360, damping: 32, mass: 0.7 });
  const ringY = useSpring(-200, { stiffness: 360, damping: 32, mass: 0.7 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setEnabled(mediaQuery.matches);
    apply();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", apply);
      return () => mediaQuery.removeEventListener("change", apply);
    }

    mediaQuery.addListener(apply);
    return () => mediaQuery.removeListener(apply);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.removeAttribute("data-cursor");
      return;
    }

    document.body.setAttribute("data-cursor", "custom");

    const onMouseMove = (event: MouseEvent) => {
      const x = event.clientX;
      const y = event.clientY;

      dotX.set(x - 4);
      dotY.set(y - 4);
      ringX.set(x - 18);
      ringY.set(y - 18);
      setIsVisible(true);
      setIsInteractive(isInteractiveTarget(event.target));
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeaveWindow = () => {
      setIsVisible(false);
      setIsPressed(false);
    };
    const onMouseOutWindow = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        onMouseLeaveWindow();
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseout", onMouseOutWindow);
    window.addEventListener("blur", onMouseLeaveWindow);

    return () => {
      document.body.removeAttribute("data-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseout", onMouseOutWindow);
      window.removeEventListener("blur", onMouseLeaveWindow);
    };
  }, [dotX, dotY, enabled, ringX, ringY]);

  if (!enabled) {
    return null;
  }

  const ringScale = isPressed ? 0.82 : isInteractive ? 1.45 : 1;
  const dotScale = isPressed ? 0.7 : isInteractive ? 1.2 : 1;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: ringScale,
          borderColor: isInteractive ? "rgba(201, 168, 76, 0.95)" : "rgba(201, 168, 76, 0.6)",
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[110] h-9 w-9 rounded-full border"
      />

      <motion.div
        aria-hidden
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: dotScale,
          backgroundColor: isInteractive ? "rgba(201, 168, 76, 0.92)" : "rgba(255, 255, 255, 0.9)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[111] h-2 w-2 rounded-full"
      />
    </>
  );
}
