"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress({
  className = "pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[2px] origin-left bg-[var(--accent)]",
}: {
  className?: string;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ scaleX }}
    />
  );
}
