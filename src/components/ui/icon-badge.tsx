import type { ReactNode } from "react";

export function IconBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-deep)] text-[var(--accent)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--bg)] ${className}`}
    >
      {children}
    </span>
  );
}
