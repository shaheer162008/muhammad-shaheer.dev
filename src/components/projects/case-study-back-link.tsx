import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons";

export function CaseStudyBackLink() {
  return (
    <nav
      aria-label="Case study breadcrumb"
      className="flex flex-wrap items-center justify-between gap-4 pt-10 pb-8 sm:pt-14"
    >
      <Link
        href="/"
        className="nav-link-underline group inline-flex min-h-[48px] items-center gap-2 font-mono text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        <span>Back to portfolio</span>
      </Link>

      <Link
        href="/projects"
        className="nav-link-underline inline-flex min-h-[48px] items-center font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
      >
        All projects
      </Link>
    </nav>
  );
}
