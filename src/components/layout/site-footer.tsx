import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
  PaletteIcon,
} from "@/components/ui/icons";

export function SiteFooter() {
  return (
    <footer className="mt-20 w-full sm:mt-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] py-8 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{siteConfig.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-[var(--text-label)] transition-colors hover:text-[var(--accent)] sm:min-h-0"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-[var(--text-label)] transition-colors hover:text-[var(--accent)] sm:min-h-0"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true">·</span>
            <Link
              href="/design-system"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] sm:min-h-0"
            >
              <PaletteIcon className="h-3.5 w-3.5" />
              <span>Design System</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
