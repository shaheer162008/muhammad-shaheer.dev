"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const SPRING_SMOOTH = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.8,
} as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
