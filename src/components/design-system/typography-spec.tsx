import { typographySpecs } from "@/data/design-system";
import { Reveal } from "@/components/motion/reveal";
import { TypographyIcon } from "@/components/ui/icons";

export function TypographySpec() {
  return (
    <section aria-label="Typography specification" className="pb-20">
      <Reveal className="space-y-4">
        <p className="inline-flex items-center gap-2 font-mono-label">
          <TypographyIcon className="h-4 w-4" />
          <span>02 · TYPOGRAPHY</span>
        </p>
        <p className="font-display text-[clamp(40px,7vw,80px)] font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
          Aa <span className="text-[var(--accent)]">Space Grotesk</span>
        </p>
        <p className="text-[18px] sm:text-[20px] text-[var(--text-body)]">
          Inter for readable body text, 400 and 500.
        </p>
        <p className="font-mono-label pt-1">JETBRAINS MONO FOR LABELS</p>
      </Reveal>

      <Reveal className="mt-8 border-t border-[var(--border)]">
        {typographySpecs.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-2 border-b border-[var(--border)] py-4 md:grid-cols-[240px_1fr] md:items-center md:gap-6"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {row.label}
            </span>
            <span className="text-[14px] sm:text-[15px] text-[var(--text)]">
              {row.value}
            </span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
