"use client";

import { motion } from "motion/react";
import { hero } from "@/lib/content";
import { ease } from "@/lib/motion";
import { SplitWords } from "@/components/ui/SplitWords";
import { HeroMockup } from "@/components/hero/HeroMockup";

const load = (delay: number, y = 12) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: ease.out, delay },
});

/** Teal square used around the hero eyebrow. */
const Square = () => <span className="size-2.5 border border-[#8afff4] bg-[#0d9487]" aria-hidden />;

/** Figma: Frame 2 — pt 80 · px 160 · gap 32 · rails + bottom border. */
export function Hero() {
  return (
    <section className="relative bg-zinc-900">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 overflow-hidden border-x border-b border-zinc-800 px-5 pt-12 md:px-12 md:pt-[53px] lg:px-[160px]">
        <div className="flex w-full flex-col items-center gap-6 text-center">
          <motion.span {...load(0)} className="flex items-center gap-2.5 text-xs leading-9 font-medium text-neutral-300 sm:text-base">
            <Square /> {hero.eyebrow} <Square />
          </motion.span>
          <div className="flex w-full flex-col gap-4">
            <SplitWords
              as="h1"
              animate="show"
              blur
              stagger={0.06}
              delay={0.1}
              text={hero.title}
              className="text-[34px] leading-tight font-semibold text-white md:text-[50px]"
            />
            <motion.p {...load(0.3, 16)} className="text-lg leading-8 font-medium text-neutral-300 md:text-2xl md:leading-9">
              {hero.sub}
            </motion.p>
          </div>
        </div>

        <motion.div {...load(0.45, 16)} className="flex items-center gap-4 px-4 py-2">
          <a href="#" className="rounded-lg border-4 border-zinc-700 px-4 py-[9px] text-sm font-medium text-zinc-100 transition duration-150 hover:border-zinc-500 active:scale-[0.98]">
            {hero.secondary}
          </a>
          <a href="#pricing" className="rounded-lg border-4 border-[#0d9487] bg-zinc-50 px-4 py-[9px] text-sm font-semibold text-zinc-950 transition duration-150 hover:-translate-y-px hover:bg-white hover:shadow-[0_0_24px_rgba(13,148,135,0.45)] active:scale-[0.98]">
            {hero.primary}
          </a>
        </motion.div>

        <HeroMockup />
      </div>
    </section>
  );
}
