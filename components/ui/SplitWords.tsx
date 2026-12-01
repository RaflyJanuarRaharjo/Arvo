"use client";

import { motion, type Variants } from "motion/react";
import { ease } from "@/lib/motion";

/** Splits a heading into words that animate in with a stagger. */
export function SplitWords({
  text,
  className,
  blur = false,
  stagger = 0.05,
  delay = 0,
  as: Tag = "h2",
  animate,
}: {
  text: string;
  className?: string;
  blur?: boolean;
  stagger?: number;
  delay?: number;
  as?: "h1" | "h2" | "p";
  /** Pass "show" to play on mount instead of on scroll. */
  animate?: "show";
}) {
  const word: Variants = {
    hidden: { opacity: 0, y: 20, filter: blur ? "blur(8px)" : "blur(0px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: ease.out } },
  };
  const MotionTag = motion[Tag];
  const words = text.split(" ");
  return (
    <MotionTag
      className={className}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...(animate ? { initial: "hidden", animate } : {})}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={word} aria-hidden className="inline-block whitespace-pre">
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}
