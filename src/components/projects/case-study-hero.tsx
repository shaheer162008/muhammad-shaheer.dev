"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { TextReveal } from "@/components/motion/text-reveal";

interface CaseStudyHeroProps {
  badge: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
}

export function CaseStudyHero({
  badge,
  titleLead,
  titleAccent,
  subtitle,
}: CaseStudyHeroProps) {
  return (
    <header className="pb-12">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="font-mono-label mb-5"
      >
        {badge}
      </motion.p>

      <h1 className="font-display text-[clamp(40px,7vw,78px)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--text)]">
        <TextReveal delay={0.04}>{titleLead.trimEnd()}</TextReveal>{" "}
        <TextReveal delay={0.12}>
          <span className="text-[var(--accent)]">{titleAccent}</span>
        </TextReveal>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
        className="mt-6 max-w-[680px] text-[18px] sm:text-[20px] leading-[1.6] text-[var(--text-body)]"
      >
        {subtitle}
      </motion.p>
    </header>
  );
}
