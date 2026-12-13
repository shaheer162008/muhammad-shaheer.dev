"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { TextReveal } from "@/components/motion/text-reveal";

interface PageHeaderProps {
  label: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail?: string;
  lead?: string;
}

export function PageHeader({
  label,
  headlineLead,
  headlineAccent,
  headlineTail = "",
  lead,
}: PageHeaderProps) {
  return (
    <header className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="font-mono-label mb-5"
      >
        {label}
      </motion.p>

      <h1 className="font-display text-[clamp(44px,8vw,96px)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--text)]">
        <TextReveal delay={0.04}>{headlineLead.trimEnd()}</TextReveal>{" "}
        <TextReveal delay={0.12}>
          <span className="text-[var(--accent)]">{headlineAccent.trim()}</span>
        </TextReveal>
        {headlineTail ? (
          <>
            {" "}
            <TextReveal delay={0.2}>{headlineTail.trimStart()}</TextReveal>
          </>
        ) : null}
      </h1>

      {lead ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
          className="mt-6 max-w-[680px] text-[18px] sm:text-[20px] leading-[1.6] text-[var(--text-body)]"
        >
          {lead}
        </motion.p>
      ) : null}
    </header>
  );
}
