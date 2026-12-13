"use client";

import { faqItems } from "@/data/home";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { PlusIcon } from "@/components/ui/icons";

export function FaqAccordion() {
  return (
    <section
      id="faq"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label="HIRING FAQ"
        title="Questions founders ask first."
      />

      <Reveal className="mt-10 border-t border-[var(--border)]">
        {faqItems.map((item) => (
          <details
            key={item.question}
            open={item.defaultOpen}
            className="faq-item group border-b border-[var(--border)]"
          >
            <summary className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 py-6 text-left font-display text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
              <span>{item.question}</span>
              <span className="faq-plus inline-flex h-8 w-8 shrink-0 items-center justify-center text-[var(--accent)]">
                <PlusIcon className="h-5 w-5" />
              </span>
            </summary>
            <div className="faq-answer pb-6 pr-8">
              <p className="max-w-[720px] text-[15px] sm:text-[16px] leading-[1.65] text-[var(--text-body)]">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
