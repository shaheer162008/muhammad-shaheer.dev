export function StatusBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-[var(--text-label)] ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]"
        />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
      </span>
      <span>{text}</span>
    </span>
  );
}
