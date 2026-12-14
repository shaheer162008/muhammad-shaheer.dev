"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { heroStats } from "@/data/home";
import { EASE_OUT } from "@/components/motion/motion-provider";

export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section
      ref={containerRef}
      aria-label="Key metrics"
      className="mx-auto w-full max-w-[1200px] px-5 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-5 border-b border-[var(--border)] pb-5 sm:pb-7"
      >
        {heroStats.map((stat, idx) => (
          <motion.article
            key={stat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE_OUT }}
            className="min-w-0 border-t border-[var(--border-strong)] pt-3"
          >
            <p className="font-display text-[clamp(30px,2.8vw,36px)] font-bold leading-tight tracking-[-0.03em] text-[var(--text)]">
              {stat.value}
            </p>
            <h2 className="mt-1.5 text-[13px] font-medium leading-snug text-[var(--text-label)]">
              {stat.label}
            </h2>
            <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-muted)]">
              {stat.detail}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
