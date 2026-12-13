import { certifications } from "@/data/profile";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  AiChipIcon,
  ArrowUpRightIcon,
  CertificateIcon,
  CloudIcon,
  CompassIcon,
  LockIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";

export function CredentialsSection() {
  const { piaic, googleAI, googleCloud, lrn } = certifications;

  return (
    <section
      id="credentials"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label="CREDENTIALS"
        title="Always learning. Still shipping."
      />

      {/* Featured Credential Card - Google AI Certificate */}
      <Reveal className="mt-10">
        <SurfaceCard
          variant="featured"
          padding="md"
          className="group flex flex-col gap-3.5 sm:p-9"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono-label">{googleAI.period} · GOOGLE · COURSERA</p>
            <IconBadge>
              <CertificateIcon className="h-5 w-5" />
            </IconBadge>
          </div>
          <h3 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--text)]">
            {googleAI.title}
          </h3>
          <p className="max-w-[680px] text-[15px] leading-[1.65] text-[var(--text-body)]">
            8 courses covering AI for research, writing, data analysis, app building and deployment.
          </p>
          <div className="pt-1">
            <a
              href={googleAI.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link-underline inline-flex min-h-[48px] items-center gap-1.5 font-mono text-[13px] font-medium text-[var(--accent)]"
            >
              <span>Verify this certificate</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </SurfaceCard>
      </Reveal>

      {/* Secondary Credentials Grid */}
      <StaggerGroup
        className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5"
        stagger={0.05}
      >
        {/* PIAIC */}
        <StaggerItem key="piaic">
          <SurfaceCard variant="default" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">JUN 2023 – JUN 2025 · PIAIC</p>
              <AiChipIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
              {piaic.title}
            </h3>
            <p className="text-[15px] leading-[1.6] text-[var(--text-body)]">
              {piaic.details}
            </p>
          </SurfaceCard>
        </StaggerItem>

        {/* Google Cloud - Serverless Apps with Firebase */}
        <StaggerItem key="google-cloud-firebase">
          <SurfaceCard variant="default" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">APR 2026 · GOOGLE CLOUD</p>
              <CloudIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
              {googleCloud[1].title}
            </h3>
          </SurfaceCard>
        </StaggerItem>

        {/* Google Cloud - AI-Powered Prototypes */}
        <StaggerItem key="google-cloud-ai-studio">
          <SurfaceCard variant="default" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">APR 2026 · GOOGLE CLOUD</p>
              <SparkleIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
              {googleCloud[2].title}
            </h3>
          </SurfaceCard>
        </StaggerItem>

        {/* LRN - Digital Forensics */}
        <StaggerItem key="lrn-forensics">
          <SurfaceCard variant="default" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">JUN 2026 · LRN UK</p>
              <ShieldIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
              {lrn[1]}
            </h3>
          </SurfaceCard>
        </StaggerItem>

        {/* LRN - Cyber Security */}
        <StaggerItem key="lrn-cyber">
          <SurfaceCard variant="default" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">OCT 2025 · LRN UK</p>
              <LockIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text)]">
              {lrn[0]}
            </h3>
          </SurfaceCard>
        </StaggerItem>

        {/* In Progress - Saylani IT */}
        <StaggerItem key="saylani-progress">
          <SurfaceCard variant="dashed" padding="md" className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono-label">IN PROGRESS</p>
              <CompassIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </div>
            <p className="text-[15px] leading-[1.6] text-[var(--text-body)]">
              Saylani IT blockchain and Web3 bootcamp. International certifications next.
            </p>
          </SurfaceCard>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
