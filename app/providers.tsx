"use client";

import { MotionConfig } from "motion/react";

/** reducedMotion="user" → respects prefers-reduced-motion (transforms off, opacity kept). */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
