"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { nowTerminalData } from "@/data/home";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { SectionHeader } from "@/components/ui/section-header";
import { ReplayIcon, TerminalIcon } from "@/components/ui/icons";

export function NowTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="now"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label={nowTerminalData.sectionLabel}
        title={nowTerminalData.sectionTitle}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="mt-8 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface-deep)]"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              <TerminalIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>{nowTerminalData.windowTitle}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <ReplayIcon className="h-3 w-3" />
            <span>Replay</span>
          </button>
        </div>

        {/* Terminal Body */}
        <div
          key={replayKey}
          className="space-y-3 p-6 font-mono text-[13px] sm:p-8 sm:text-[14px] leading-[1.7] text-[var(--text-label)]"
        >
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="flex items-center gap-2 text-[var(--text)]"
          >
            <span className="text-[var(--accent)]">$</span>
            <span>{nowTerminalData.command}</span>
          </motion.div>

          <ul className="space-y-2.5 pt-1">
            {nowTerminalData.bullets.map((line, index) => (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.38,
                  delay: 0.14 + index * 0.09,
                  ease: EASE_OUT,
                }}
                className="flex items-start gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="mt-[2px] shrink-0 text-[var(--accent)]"
                >
                  ▸
                </span>
                <span>{line}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.38,
              delay: 0.14 + nowTerminalData.bullets.length * 0.09,
              ease: EASE_OUT,
            }}
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            <span className="text-[var(--accent)]">$</span>
            <span className="text-[var(--text-label)]">
              {nowTerminalData.statusPrefix}
            </span>
            <span className="text-[var(--accent)]">
              {nowTerminalData.statusValue}
            </span>
            <span
              aria-hidden="true"
              className="animate-blink-cursor inline-block h-[17px] w-[9px] translate-y-[1px] bg-[var(--accent)]"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
