import { processSteps } from "@/data/about";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  CodeIcon,
  ImproveIcon,
  SearchIcon,
  ShapeIcon,
} from "@/components/ui/icons";

const stepIcons = {
  "01": SearchIcon,
  "02": ShapeIcon,
  "03": CodeIcon,
  "04": ImproveIcon,
} as const;

export function ProcessGrid() {
  return (
    <section aria-label="How I work" className="pb-16 sm:pb-20">
      <Reveal>
        <p className="font-mono-label mb-6">HOW I WORK</p>
      </Reveal>

      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-5"
        stagger={0.06}
      >
        {processSteps.map((step) => {
          const StepIcon =
            stepIcons[step.number as keyof typeof stepIcons] ?? SearchIcon;

          return (
            <StaggerItem key={step.number}>
              <SurfaceCard
                padding="md"
                className="group flex h-full flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono-label">{step.number}</p>
                  <IconBadge>
                    <StepIcon className="h-5 w-5" />
                  </IconBadge>
                </div>
                <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {step.title}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[var(--text-body)]">
                  {step.description}
                </p>
              </SurfaceCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
