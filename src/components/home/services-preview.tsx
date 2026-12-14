import { homeServices } from "@/data/services";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  AiChipIcon,
  FrontendIcon,
  FullStackIcon,
  SurveillanceIcon,
  TeamLeadIcon,
  Web3Icon,
} from "@/components/ui/icons";

const serviceIcons = {
  "01": FullStackIcon,
  "02": AiChipIcon,
  "03": SurveillanceIcon,
  "04": Web3Icon,
  "05": TeamLeadIcon,
  "06": FrontendIcon,
} as const;

export function ServicesPreview() {
  return (
    <section
      id="services"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label="SERVICES"
        title="What I can take off your plate."
        action={{ label: "All services", href: "/services" }}
      />

      <StaggerGroup
        className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5"
        stagger={0.07}
      >
        {homeServices.map((service) => {
          const ServiceIcon =
            serviceIcons[service.number as keyof typeof serviceIcons] ??
            FullStackIcon;

          return (
            <StaggerItem key={service.number}>
              <SurfaceCard
                padding="md"
                className="group flex h-full flex-col gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono-label">{service.number}</p>
                  <IconBadge>
                    <ServiceIcon className="h-5 w-5" />
                  </IconBadge>
                </div>
                <h3 className="font-display text-[22px] sm:text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text)]">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[var(--text-body)]">
                  {service.description}
                </p>
                {service.platforms ? (
                  <p className="pt-1 font-mono-label">
                    {service.platforms.join(" · ")}
                  </p>
                ) : null}
                {service.stack ? (
                  <p className="text-[13px] leading-[1.55] text-[var(--text-muted)]">
                    {service.stack}
                  </p>
                ) : null}
              </SurfaceCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
