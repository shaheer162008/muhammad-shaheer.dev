"use client";

import { useState } from "react";
import { toast } from "sonner";
import { copyPasteTokensCss } from "@/data/design-system";
import { Reveal } from "@/components/motion/reveal";
import { CheckIcon, CodeIcon, CopyIcon } from "@/components/ui/icons";

export function TokensCodeBlock() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyPasteTokensCss);
      setCopied(true);
      toast.success("Copied CSS design tokens");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not access clipboard");
    }
  }

  return (
    <section aria-label="Copy-paste CSS tokens" className="pb-8">
      <Reveal>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-mono-label">
            <CodeIcon className="h-4 w-4" />
            <span>07 · COPY-PASTE TOKENS</span>
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--text-label)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                <span className="text-[var(--accent)]">Copied CSS</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-4 w-4" />
                <span>Copy tokens</span>
              </>
            )}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-[20px] border border-[var(--border)] bg-[var(--surface-deep)] p-6 font-mono text-[13px] leading-[1.7] text-[var(--text-label)] sm:p-8">
          <code>{copyPasteTokensCss}</code>
        </pre>
      </Reveal>
    </section>
  );
}
