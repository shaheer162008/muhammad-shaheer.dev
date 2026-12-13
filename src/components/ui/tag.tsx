import type { ReactNode } from "react";

export function Tag({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`ds-tag inline-flex items-center rounded-full border border-[var(--border-strong)] bg-transparent px-3.5 py-1.5 text-[13px] font-medium leading-none text-[var(--text-label)] ${className}`}
    >
      {children}
    </span>
  );
}
