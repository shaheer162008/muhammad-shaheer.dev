import { layoutSpecs } from "@/data/design-system";
import { Reveal } from "@/components/motion/reveal";
import { LayoutIcon } from "@/components/ui/icons";

export function LayoutSpec() {
  return (
    <section aria-label="Layout and shape specification" className="pb-20">
      <Reveal>
        <p className="mb-6 inline-flex items-center gap-2 font-mono-label">
          <LayoutIcon className="h-4 w-4" />
          <span>03 · LAYOUT AND SHAPE</span>
        </p>
        <div className="border-t border-[var(--border)]">
          {layoutSpecs.map((row) => (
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
        </div>
      </Reveal>
    </section>
  );
}
