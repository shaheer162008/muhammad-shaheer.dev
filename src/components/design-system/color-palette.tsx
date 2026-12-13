"use client";

import { useState } from "react";
import { toast } from "sonner";
import { colorSwatches } from "@/data/design-system";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import { CheckIcon, CopyIcon, PaletteIcon } from "@/components/ui/icons";

export function ColorPalette() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  async function handleCopyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      toast.success(`Copied ${hex}`);
      setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1600);
    } catch {
      toast.error("Could not access clipboard");
    }
  }

  return (
    <section aria-label="Color palette" className="pt-4 pb-20">
      <Reveal>
        <p className="mb-8 inline-flex items-center gap-2 font-mono-label">
          <PaletteIcon className="h-4 w-4" />
          <span>01 · COLOR</span>
        </p>
      </Reveal>

      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-5"
        stagger={0.04}
      >
        {colorSwatches.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          return (
            <StaggerItem key={swatch.name}>
              <button
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="block h-full w-full text-left rounded-[20px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <SurfaceCard
                  padding="sm"
                  className="flex h-full flex-col gap-4 overflow-hidden p-0"
                >
                  <div
                    className="h-24 w-full border-b border-[var(--border)]"
                    style={{ backgroundColor: swatch.swatchColor }}
                  />
                  <div className="flex flex-1 flex-col gap-2 px-5 pb-5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-[17px] font-semibold text-[var(--text)]">
                        {swatch.name}
                      </h2>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {isCopied ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                            <span className="text-[var(--accent)]">Copied</span>
                          </>
                        ) : (
                          <CopyIcon className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                    <p className="font-mono text-[12px] text-[var(--accent)]">
                      {swatch.hex}
                    </p>
                    <p className="text-[13px] leading-[1.55] text-[var(--text-body)]">
                      {swatch.description}
                    </p>
                  </div>
                </SurfaceCard>
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
