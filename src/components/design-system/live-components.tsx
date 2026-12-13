"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { PillButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { Tag } from "@/components/ui/tag";
import { SparkleIcon, TerminalIcon } from "@/components/ui/icons";

export function LiveComponents() {
  const [clicks, setClicks] = useState(0);
  const [sampleInput, setSampleInput] = useState("");

  return (
    <section aria-label="Live components" className="pb-20">
      <Reveal>
        <p className="mb-6 inline-flex items-center gap-2 font-mono-label">
          <SparkleIcon className="h-4 w-4" />
          <span>04 · COMPONENTS</span>
        </p>
        <SurfaceCard interactive={false} padding="md" className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono-label">LIVE COMPONENTS</p>
            {clicks > 0 ? (
              <span className="font-mono text-[12px] text-[var(--text-muted)]">
                Triggered {clicks}×
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <PillButton
              variant="primary"
              onClick={() => setClicks((c) => c + 1)}
            >
              Primary button
            </PillButton>
            <PillButton
              variant="secondary"
              onClick={() => setClicks((c) => c + 1)}
            >
              Secondary button
            </PillButton>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Tag>Tag</Tag>
            <StatusBadge text="STATUS BADGE" />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ds-sample-input"
              className="block text-[14px] font-medium text-[var(--text-label)]"
            >
              Input
            </label>
            <input
              id="ds-sample-input"
              type="text"
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              placeholder="Placeholder"
              className="min-h-[48px] w-full rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface-deep)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--surface-deep)] px-5 py-4 font-mono text-[13px] text-[var(--text-label)]">
            <TerminalIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span className="text-[var(--accent)]">$</span>{" "}
            <span>
              {sampleInput.trim() ? sampleInput : "terminal block"}
            </span>{" "}
            <span
              aria-hidden="true"
              className="animate-blink-cursor inline-block h-[16px] w-[8px] bg-[var(--accent)]"
            />
          </div>
        </SurfaceCard>
      </Reveal>
    </section>
  );
}
