import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ArrowRightIcon } from "./icons";

interface SectionHeaderProps {
  label: string;
  title: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeader({
  label,
  title,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <Reveal
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div className="space-y-3">
        <p className="font-mono-label">{label}</p>
        <h2 className="font-display text-[clamp(32px,5vw,52px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--text)]">
          {title}
        </h2>
      </div>
      {action ? (
        <Link
          href={action.href}
          className="nav-link-underline group inline-flex min-h-[48px] items-center gap-2 self-start text-[15px] font-medium text-[var(--text-label)] transition-colors hover:text-[var(--accent)] sm:self-end"
        >
          <span>{action.label}</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      ) : null}
    </Reveal>
  );
}
