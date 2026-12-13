import { Reveal } from "@/components/motion/reveal";
import { OutcomeIcon, PipelineIcon, TargetIcon } from "@/components/ui/icons";

const sectionIcons = {
  "01": TargetIcon,
  "02": PipelineIcon,
  "03": OutcomeIcon,
} as const;

interface CaseStudySectionItem {
  number: string;
  label: string;
  heading: string;
  body: string;
}

export function CaseStudyNarrative({
  sections,
}: {
  sections: CaseStudySectionItem[];
}) {
  return (
    <div className="space-y-12 pb-12">
      {sections.map((section, idx) => {
        const SectionIcon =
          sectionIcons[section.number as keyof typeof sectionIcons] ??
          TargetIcon;

        return (
          <Reveal key={section.number} delay={idx * 0.05}>
            <section className="space-y-3">
              <p className="inline-flex items-center gap-2 font-mono-label">
                <SectionIcon className="h-4 w-4" />
                <span>
                  {section.number} · {section.label}
                </span>
              </p>
              <h2 className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text)]">
                {section.heading}
              </h2>
              <p className="max-w-[720px] text-[16px] leading-[1.7] text-[var(--text-body)]">
                {section.body}
              </p>
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
