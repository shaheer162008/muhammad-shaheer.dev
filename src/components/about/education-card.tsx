import { educationData } from "@/data/about";
import { Reveal } from "@/components/motion/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import { IconBadge } from "@/components/ui/icon-badge";
import { EducationIcon } from "@/components/ui/icons";

export function EducationCard() {
  return (
    <section aria-label="Education" className="pb-8">
      <Reveal>
        <p className="font-mono-label mb-6">{educationData.label}</p>
        <SurfaceCard
          padding="md"
          className="group flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5"
        >
          <IconBadge className="h-12 w-12">
            <EducationIcon className="h-6 w-6" />
          </IconBadge>
          <div className="space-y-1.5">
            <h2 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)]">
              {educationData.degree}
            </h2>
            <p className="text-[15px] leading-[1.6] text-[var(--text-body)]">
              {educationData.institution}
            </p>
          </div>
        </SurfaceCard>
      </Reveal>
    </section>
  );
}
