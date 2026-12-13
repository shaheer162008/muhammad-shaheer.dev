import type { ServiceItem } from "@/data/services";
import { SurfaceCard } from "@/components/ui/surface-card";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  AiChipIcon,
  EngagementIcon,
  FullStackIcon,
  PerformanceIcon,
  TeamLeadIcon,
  Web3Icon,
} from "@/components/ui/icons";

const serviceCardIcons = {
  "01": FullStackIcon,
  "02": AiChipIcon,
  "03": PerformanceIcon,
  "04": Web3Icon,
  "05": TeamLeadIcon,
  "06": EngagementIcon,
} as const;

export function ServiceCard({ service }: { service: ServiceItem }) {
  const ServiceIcon =
    serviceCardIcons[service.number as keyof typeof serviceCardIcons] ??
    FullStackIcon;

  return (
    <SurfaceCard
      padding="md"
      className="group flex h-full flex-col justify-between gap-5"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono-label">{service.number}</p>
          <IconBadge>
            <ServiceIcon className="h-5 w-5" />
          </IconBadge>
        </div>
        <h2 className="font-display text-[22px] sm:text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text)]">
          {service.title}
        </h2>
        <p className="text-[15px] leading-[1.65] text-[var(--text-body)]">
          {service.description}
        </p>
      </div>

      {service.stack ? (
        <p className="text-[13px] leading-[1.55] text-[var(--text-muted)]">
          {service.stack}
        </p>
      ) : null}
    </SurfaceCard>
  );
}
