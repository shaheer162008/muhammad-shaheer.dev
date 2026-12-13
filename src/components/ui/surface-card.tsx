import type { ReactNode } from "react";

export type CardVariant = "default" | "featured" | "dashed";

interface SurfaceCardProps {
  children: ReactNode;
  variant?: CardVariant;
  interactive?: boolean;
  padding?: "sm" | "md" | "lg";
  className?: string;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-[var(--surface)] border border-[var(--border)]",
  featured: "bg-[var(--surface)] border border-[var(--accent)]",
  dashed:
    "bg-[var(--surface)] border border-dashed border-[var(--border-strong)]",
};

const paddingClasses = {
  sm: "p-6",
  md: "p-7 sm:p-8",
  lg: "p-7 sm:p-11",
};

export function SurfaceCard({
  children,
  variant = "default",
  interactive = true,
  padding = "md",
  className = "",
}: SurfaceCardProps) {
  return (
    <div
      className={`rounded-[20px] ${variantClasses[variant]} ${paddingClasses[padding]} ${interactive ? "ds-card" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
