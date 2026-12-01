"use client";

import { motion } from "motion/react";
import { fadeUp, staggerContainer, viewport } from "@/lib/motion";
import { SplitWords } from "./SplitWords";

/** Shared section header (Figma: gap 24 · pt 104 · pb 56 · border-bottom). */
export function SectionHeader({
  eyebrow,
  title,
  sub,
  children,
  className = "pb-14",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  /** Extra content under the sub (e.g. pricing toggle). */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.header
      className={`flex flex-col items-center gap-6 border-b border-zinc-800 px-6 pt-20 text-center md:pt-[104px] ${className}`}
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <motion.span variants={fadeUp(12)} className="font-mono text-[11px] tracking-[0.08em] whitespace-pre text-zinc-500">
        {eyebrow}
      </motion.span>
      <SplitWords
        text={title}
        className="max-w-5xl font-display text-4xl font-medium tracking-[-0.02em] text-zinc-50 md:text-[56px] md:leading-[1.25]"
      />
      {sub && (
        <motion.p variants={fadeUp(16)} className="max-w-3xl text-lg text-zinc-400">
          {sub}
        </motion.p>
      )}
      {children}
    </motion.header>
  );
}
