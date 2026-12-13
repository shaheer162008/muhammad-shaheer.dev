"use client";

import { motion } from "motion/react";
import { experience } from "@/data/profile";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { SectionHeader } from "@/components/ui/section-header";

export function ExperienceList() {
  return (
    <section
      id="experience"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader label="EXPERIENCE" title="Shipping with intent." />

      <div className="mt-10 border-t border-[var(--border)]">
        {experience.map((item, idx) => (
          <motion.article
            key={`${item.company}-${item.period}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: EASE_OUT,
            }}
            className="grid grid-cols-1 gap-4 border-b border-[var(--border)] py-8 transition-colors duration-200 hover:border-[var(--border-strong)] md:grid-cols-[minmax(220px,340px)_1fr] md:gap-8"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {item.period}
              </p>
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                {item.company}
              </h3>
              <p className="text-[14px] text-[var(--text-muted)]">{item.role}</p>
              {item.type && (
                <p className="text-[12px] text-[var(--accent)]">{item.type}</p>
              )}
            </div>

            <div className="space-y-2 md:pt-5">
              {item.bullets.map((bullet, bi) => (
                <p key={bi} className="text-[15px] sm:text-[16px] leading-[1.65] text-[var(--text-body)]">
                  {bullet}
                </p>
              ))}
              {("najamUrl" in item) && item.najamUrl && (
                <a
                  href={item.najamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] text-[var(--accent)] hover:underline"
                >
                  <span>Najam Saeed →</span>
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
