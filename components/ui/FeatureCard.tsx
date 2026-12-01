"use client";

import { motion, type Variants } from "motion/react";
import clsx from "clsx";
import { IsoArt, type Scene } from "@/components/illustrations/iso";
import { icons, type IconKey } from "./icons";
import { Button } from "./Button";
import { ease, spring } from "@/lib/motion";

type Props = {
  scene: Scene;
  parts?: Record<string, Variants>;
  grid?: boolean;
  problem: string;
  title: string;
  desc: string;
  cta: string;
  status: string;
  statusIcon: IconKey;
  chip?: string;
  chipIcon?: IconKey;
  /** Seconds — offsets the float loop & click sequence between cards. */
  delay?: number;
  className?: string;
};

const Cursor = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <path d="M4 3l7.5 18 2.4-7.3L21 11.3 4 3Z" fill="#fff" stroke="#18181B" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

/**
 * Card used by Problem + Features.
 * Sequence on enter (see Figma annotation): card fades up → art floats in →
 * cursor glides to chip → click → chip pops → problem dims → status slides in.
 */
export function FeatureCard({ scene, parts, grid, problem, title, desc, cta, status, statusIcon, chip, chipIcon = "file", delay = 0, className }: Props) {
  const StatusIcon = icons[statusIcon];
  const ChipIcon = icons[chipIcon];
  const tC = 0.9 + delay; // cursor start

  return (
    <motion.article
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ease.out } } }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={clsx("group relative flex flex-col border border-zinc-800 bg-zinc-800/50 p-2 transition-colors hover:border-zinc-700", className)}
    >
      {/* Spotlight: soft glow following the pointer + border that lights up near it */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(52,211,153,0.10), transparent 45%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: 1,
          background: "radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgba(52,211,153,0.9), transparent 60%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="flex flex-1 flex-col overflow-hidden border border-zinc-800 bg-zinc-900">
        {/* Illustration */}
        <div className="relative h-[220px] overflow-hidden bg-zinc-950 bg-[radial-gradient(#3F3F46_0.9px,transparent_0.9px)] [background-size:20px_20px]">
          <motion.div
            className="absolute inset-0 transition-transform duration-[400ms] ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out, delay: 0.3 + delay } } }}
          >
            {/* CSS float loop (keeps variant propagation to the art's animated parts intact) */}
            <div className="absolute inset-0">
              <IsoArt scene={scene} parts={parts} grid={grid} className="absolute inset-0 h-full w-full" />
            </div>
          </motion.div>

          {chip && (
            <>
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { ...spring.bouncy, delay: tC + 0.7 } } }}
                className="absolute top-5 right-5 flex items-center gap-[7px] rounded-[9px] bg-zinc-50 px-2.5 py-[7px] font-mono text-[13px] font-medium text-zinc-950 shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
              >
                <ChipIcon className="size-3.5" /> {chip}
              </motion.div>
              <motion.div
                className="absolute top-[42px] right-3"
                variants={{
                  hidden: { opacity: 0, x: 60, y: 50 },
                  show: {
                    opacity: 1, x: 0, y: 0, scale: [1, 1, 0.8, 1],
                    transition: { delay: tC, duration: 0.6, ease: ease.inOut, scale: { delay: tC + 0.6, duration: 0.25, times: [0, 0.01, 0.4, 1] } },
                  },
                }}
              >
                <Cursor />
              </motion.div>
            </>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-2.5 border-y border-zinc-800 p-6">
          <motion.p
            className="flex items-center gap-2 font-mono text-xs text-zinc-500"
            variants={{ hidden: { opacity: 1 }, show: { opacity: 0.55, transition: { delay: tC + 0.9, duration: 0.4 } } }}
          >
            <span className="size-1.5 rounded-full bg-red-400" />
            <span className="relative">
              {problem}
              <motion.span
                className="absolute top-1/2 left-0 h-px bg-zinc-500"
                variants={{ hidden: { width: "0%" }, show: { width: "100%", transition: { delay: tC + 0.9, duration: 0.4, ease: ease.out } } }}
              />
            </span>
          </motion.p>
          <h3 className="text-xl font-medium text-zinc-50">{title}</h3>
          <p className="text-[15px] leading-[23px] text-zinc-400">{desc}</p>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 pr-5">
          <Button variant="ghost">{cta}</Button>
          <motion.span
            className="flex items-center gap-[7px] text-[13px] text-zinc-400"
            variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { delay: tC + 0.9, duration: 0.4, ease: ease.out } } }}
          >
            <StatusIcon className="size-3.5 text-emerald-400" /> {status}
          </motion.span>
        </div>
      </div>
    </motion.article>
  );
}
