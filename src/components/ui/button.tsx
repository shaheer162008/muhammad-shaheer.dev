"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { MagneticWrap } from "@/components/motion/magnetic-wrap";

export type ButtonVariant = "primary" | "secondary" | "dark" | "dark-outline";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)] font-medium",
  secondary:
    "bg-transparent text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent)] font-medium",
  dark:
    "bg-[var(--bg)] text-[var(--text)] border border-[var(--bg)] font-medium",
  "dark-outline":
    "bg-transparent text-[var(--bg)] border border-[var(--bg)]/45 hover:bg-[var(--bg)] hover:text-[var(--text)] font-medium",
};

const baseClasses =
  "ds-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] sm:text-[15px] leading-none tracking-[-0.01em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  magnetic?: boolean;
}

export function PillButton({
  children,
  variant = "primary",
  magnetic = false,
  className = "",
  type = "button",
  ...rest
}: PillButtonProps) {
  const button = (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );

  return magnetic ? <MagneticWrap>{button}</MagneticWrap> : button;
}

interface PillLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
}

export function PillLink({
  href,
  children,
  variant = "primary",
  external = false,
  magnetic = false,
  className = "",
}: PillLinkProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  const isMailOrTel = href.startsWith("mailto:") || href.startsWith("tel:");

  const linkEl =
    external || isMailOrTel ? (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );

  return magnetic ? <MagneticWrap>{linkEl}</MagneticWrap> : linkEl;
}
