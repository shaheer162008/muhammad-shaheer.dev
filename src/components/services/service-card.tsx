import type { ServiceItem } from "@/data/services";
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

const serviceCardIcons = {
  "01": FullStackIcon,
  "02": AiChipIcon,
  "03": SurveillanceIcon,
  "04": Web3Icon,
  "05": TeamLeadIcon,
  "06": FrontendIcon,
} as const;

function MobileAppPreview() {
  return (
    <div
      role="img"
      aria-label="Android and iOS app interface preview"
      className="flex min-h-[176px] items-center justify-center gap-8 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-deep)] px-5 py-4"
    >
      {["Android", "iOS"].map((platform, index) => (
        <div key={platform} className="flex flex-col items-center gap-2">
          <div
            className={`h-[112px] w-[62px] rounded-[17px] border border-[var(--border-outline)] bg-[var(--bg)] p-[5px] ${
              index === 1 ? "translate-y-2" : "-translate-y-1"
            }`}
          >
            <div className="flex h-full flex-col gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-2">
              <span className="mx-auto h-1 w-5 rounded-full bg-[var(--border-outline)]" />
              <span className="h-2 w-8 rounded-sm bg-[var(--text-label)]/70" />
              <span className="h-7 rounded-[5px] border border-[var(--border-strong)] bg-[var(--surface-deep)]" />
              <span className="h-1.5 w-10 rounded-full bg-[var(--border-strong)]" />
              <span className="h-1.5 w-7 rounded-full bg-[var(--border-strong)]" />
              <span className="mt-auto h-2 rounded-full bg-[var(--accent)]" />
            </div>
          </div>
          <span className="font-mono-label">{platform}</span>
        </div>
      ))}
    </div>
  );
}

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

      {service.platforms ? <MobileAppPreview /> : null}

      {service.stack ? (
        <p className="text-[13px] leading-[1.55] text-[var(--text-muted)]">
          {service.stack}
        </p>
      ) : null}
    </SurfaceCard>
  );
}
