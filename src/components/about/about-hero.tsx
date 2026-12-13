"use client";

import { motion } from "motion/react";
import { aboutHeroData } from "@/data/about";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { TextReveal } from "@/components/motion/text-reveal";
import { PortraitIcon } from "@/components/ui/icons";

export function AboutHero() {
  return (
    <section className="grid grid-cols-1 items-start gap-10 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="font-mono-label mb-5"
        >
          {aboutHeroData.label}
        </motion.p>

        <h1 className="font-display text-[clamp(44px,8vw,86px)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--text)]">
          <TextReveal delay={0.04}>Engineer</TextReveal>
          <br />
          <TextReveal delay={0.1}>first.</TextReveal>{" "}
          <TextReveal delay={0.16}>
            <span className="text-[var(--accent)]">Builder</span>
          </TextReveal>
          <br />
          <TextReveal delay={0.22}>always.</TextReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT }}
          className="mt-8 max-w-[560px] text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]"
        >
          {aboutHeroData.bio}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
        className="flex min-h-[380px] sm:min-h-[460px] w-full flex-col items-center justify-center gap-3 rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center"
      >
        <PortraitIcon className="h-10 w-10 text-[var(--text-muted)]" />
        <p className="text-[14px] text-[var(--text-muted)]">
          {aboutHeroData.photoPlaceholder}
        </p>
      </motion.div>
    </section>
  );
}
