"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { formatShortIDR, pricing } from "@/lib/content";
import { ease, spring, stagger, viewport } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

type Cycle = "monthly" | "yearly";

/** Price that rolls up/down when the billing cycle changes. */
function RollingPrice({ value }: { value: string }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.25, ease: ease.out }}
          className="font-mono text-[44px] font-medium tracking-[-0.03em] text-zinc-50"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("yearly");

  return (
    <Section id="pricing">
      <SectionHeader eyebrow={pricing.eyebrow} title={pricing.title} sub={pricing.sub} className="pb-10">
        {/* Billing toggle — thumb shared via layoutId */}
        <LayoutGroup>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            role="radiogroup"
            aria-label="Billing cycle"
            className="flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950 p-1.5"
          >
            {(["monthly", "yearly"] as const).map((c) => (
              <button
                key={c}
                role="radio"
                aria-checked={cycle === c}
                onClick={() => setCycle(c)}
                className={clsx("relative flex items-center gap-2.5 rounded-full py-2 text-sm font-medium transition-colors", c === "yearly" ? "pr-2 pl-[22px]" : "px-[22px]", cycle === c ? "text-zinc-50" : "text-zinc-400")}
              >
                {cycle === c && <motion.span layoutId="billing-thumb" transition={spring.pop} className="absolute inset-0 rounded-full bg-zinc-800" />}
                <span className="relative capitalize">{c}</span>
                {c === "yearly" && (
                  <motion.span
                    animate={{ scale: cycle === "yearly" ? 1 : 0.9, opacity: cycle === "yearly" ? 1 : 0.6 }}
                    transition={spring.bouncy}
                    className="relative rounded-full bg-emerald-400 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-zinc-950"
                  >
                    2 MONTHS OFF
                  </motion.span>
                )}
              </button>
            ))}
          </motion.div>
        </LayoutGroup>
      </SectionHeader>

      <motion.div
        className="grid border-b border-zinc-800 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger.cards } } }}
      >
        {pricing.plans.map((p, i) => {
          const rec = "recommended" in p && p.recommended;
          const perMonth = cycle === "yearly" ? p.yearly / 12 : p.monthly;
          const price = formatShortIDR(Math.round(perMonth / 1000) * 1000);
          const showOld = cycle === "yearly" && p.monthly > 0;
          return (
            <motion.div
              key={p.name}
              variants={{ hidden: { opacity: 0, y: 24, scale: rec ? 0.98 : 1 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: ease.out } } }}
              className={clsx("relative flex flex-col px-6 pt-14 pb-14 sm:px-10 lg:px-14 lg:pt-16 lg:pb-[72px]", rec ? "border border-emerald-400/55 bg-zinc-950/45" : i < 2 ? "border-b border-zinc-800 lg:border-b-0 lg:border-r" : "")}
            >
              {rec && (
                <motion.span
                  className="absolute inset-x-0 top-0 h-1.5 origin-left bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.5)]"
                  variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease: ease.out, delay: 0.4 } } }}
                />
              )}
              <div className="flex items-center justify-between">
                <h3 className="font-display text-4xl font-medium text-zinc-50">{p.name}</h3>
                {rec && <span className="rounded-full border border-emerald-400 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-emerald-400">RECOMMENDED</span>}
              </div>
              <p className="mt-3 text-[15px] leading-[23px] text-zinc-400">{p.desc}</p>
              <div className="mt-8 flex items-baseline gap-2.5">
                <AnimatePresence>
                  {showOld && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-mono text-[22px] text-zinc-500 line-through">
                      {formatShortIDR(p.monthly)}
                    </motion.span>
                  )}
                </AnimatePresence>
                <RollingPrice value={price} />
                <span className="text-[15px] text-zinc-400">/month</span>
              </div>
              <p className="mt-1.5 text-[13px] text-zinc-500">
                {p.monthly === 0 ? "Free forever" : cycle === "yearly" ? `Billed annually • ${formatShortIDR(p.yearly)}/yr` : "Billed monthly"}
              </p>
              <Button variant={rec ? "primary" : "outline"} className="mt-8 !rounded-xl py-4 text-base">{p.cta}</Button>
              <motion.ul className="mt-7" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03, delayChildren: 0.3 } } }}>
                {p.features.map((f, fi) => (
                  <motion.li
                    key={f}
                    variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
                    className={clsx("flex items-center gap-3 py-3.5 text-[15px] text-zinc-200", fi < p.features.length - 1 && "border-b border-dashed border-zinc-800")}
                  >
                    <Check className={clsx("size-4", rec ? "text-emerald-400" : "text-zinc-400")} strokeWidth={2} /> {f}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          );
        })}
      </motion.div>
      <p className="px-6 py-6 text-center font-display text-[13px] text-zinc-500">{pricing.note}</p>
    </Section>
  );
}
