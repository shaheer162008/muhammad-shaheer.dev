"use client";

import { useState } from "react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export function ContactChannels() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  async function handleCopy(field: string, value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(`Copied ${label} to clipboard`);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    } catch {
      toast.error("Could not access clipboard");
    }
  }

  return (
    <StaggerGroup className="flex flex-col gap-5" stagger={0.07}>
      <StaggerItem>
        <SurfaceCard padding="md" className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 font-mono-label">
              <MailIcon className="h-4 w-4" />
              <span>EMAIL</span>
            </p>
            <button
              type="button"
              onClick={() => handleCopy("email", siteConfig.email, "email")}
              aria-label="Copy email address"
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copiedField === "email" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[48px] items-center font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)] break-all transition-colors hover:text-[var(--accent)]"
          >
            {siteConfig.email}
          </a>
        </SurfaceCard>
      </StaggerItem>

      <StaggerItem>
        <SurfaceCard padding="md" className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 font-mono-label">
              <WhatsAppIcon className="h-4 w-4" />
              <span>WHATSAPP</span>
            </p>
            <button
              type="button"
              onClick={() =>
                handleCopy("whatsapp", siteConfig.whatsappDisplay, "WhatsApp")
              }
              aria-label="Copy WhatsApp number"
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {copiedField === "whatsapp" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)] transition-colors hover:text-[var(--accent)]"
          >
            {siteConfig.whatsappDisplay}
          </a>
        </SurfaceCard>
      </StaggerItem>

      <StaggerItem>
        <SurfaceCard padding="md" className="flex flex-col gap-3">
          <p className="font-mono-label">ELSEWHERE</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link-underline inline-flex min-h-[48px] items-center gap-1.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[var(--text-muted)]" aria-hidden="true">
              ·
            </span>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link-underline inline-flex min-h-[48px] items-center gap-1.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>GitHub</span>
            </a>
            <span className="text-[var(--text-muted)]" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>{siteConfig.location}</span>
            </span>
          </div>
        </SurfaceCard>
      </StaggerItem>
    </StaggerGroup>
  );
}
