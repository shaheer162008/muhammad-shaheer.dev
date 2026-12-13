"use client";

import { motion } from "motion/react";
import { heroData } from "@/data/home";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { TextReveal } from "@/components/motion/text-reveal";
import { StatusBadge } from "@/components/ui/status-badge";
import { PillLink } from "@/components/ui/button";
import { ArrowUpRightIcon, FolderIcon } from "@/components/ui/icons";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-5 pt-7 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        <StatusBadge text={heroData.badge} />
      </motion.div>

      <h1 className="mt-5 font-display text-[clamp(40px,6vw,72px)] font-bold leading-[0.98] tracking-[-0.045em] text-[var(--text)]">
        <TextReveal delay={0.06}>{heroData.headlineBefore.trimEnd()}</TextReveal>{" "}
        <TextReveal delay={0.14}>
          <span className="text-[var(--accent)]">{heroData.headlineAccent}</span>
        </TextReveal>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
        className="mt-5 max-w-[640px] text-[16px] leading-[1.65] text-[var(--text-body)] sm:text-[18px]"
      >
        {heroData.lead}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
        className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4"
      >
        <PillLink href={heroData.primaryCta.href} variant="primary">
          <span>{heroData.primaryCta.label}</span>
          <ArrowUpRightIcon className="h-4 w-4" />
        </PillLink>
        <PillLink href={heroData.secondaryCta.href} variant="secondary">
          <FolderIcon className="h-4 w-4 text-[var(--accent)]" />
          <span>{heroData.secondaryCta.label}</span>
        </PillLink>
      </motion.div>
    </section>
  );
}
