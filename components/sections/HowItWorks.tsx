"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import clsx from "clsx";
import { howItWorks } from "@/lib/content";
import { ease, fadeUp, viewport } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const STEP_MS = 5000;

/** Deterministic pixel-noise blocks (seeded so SSR and client match). */
function useNoise(rows = 24, w = 820) {
  return useMemo(() => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const out: { x: number; y: number; w: number; o: number; d: number }[] = [];
    for (let r = 0; r < rows; r++) {
      let x = -20 + rnd() * 40;
      while (x < w) {
        const bw = 20 + rnd() * 70;
        if (rnd() < 0.45) out.push({ x, y: 8 + r * 22, w: bw, o: 0.25 + rnd() * 0.55, d: rnd() * 3 });
        x += bw + 8 + rnd() * 60;
      }
    }
    return out;
  }, [rows, w]);
}

const STICKY_TOP = 96; // below the 76px navbar
const PANEL_H = 520;

function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

/** Left progress bar of a step, driven by scroll (desktop). */
function ScrollBar({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const scaleY = useTransform(progress, (p) => Math.min(1, Math.max(0, p * 3 - index)));
  return <motion.span style={{ scaleY }} className="absolute inset-y-0 left-0 w-0.5 origin-top bg-emerald-400" />;
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const noise = useNoise();
  const desktop = useIsDesktop();
  const running = inView && !paused && !desktop;

  /* Desktop: the stepper sticks and the scroll position picks the step. */
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: [`start ${STICKY_TOP}px`, `end ${STICKY_TOP + PANEL_H}px`] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!desktop) return;
    setActive(Math.min(howItWorks.steps.length - 1, Math.max(0, Math.floor(p * 3))));
  });

  const go = (i: number) => {
    if (!desktop || !track.current) return setActive(i);
    const el = track.current;
    const top = el.getBoundingClientRect().top + window.scrollY - STICKY_TOP;
    const dist = el.offsetHeight - PANEL_H;
    window.scrollTo({ top: top + (dist * (i + 0.15)) / 3, behavior: "smooth" });
  };

  // Mobile/tablet: auto-advance every 5s while visible and not hovered
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % howItWorks.steps.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, running]);

  const step = howItWorks.steps[active];

  return (
    <Section id="how-it-works">
      <SectionHeader eyebrow={howItWorks.eyebrow} title={howItWorks.title} sub={howItWorks.sub} />
      <div ref={track} data-how-track style={desktop ? { height: `calc(${PANEL_H}px + 180vh)` } : undefined}>
        <motion.div
          ref={ref}
          variants={fadeUp(40)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="grid lg:sticky lg:top-24 lg:grid-cols-[460px_1fr] lg:bg-zinc-900"
        >
          {/* Steps (tablist) */}
          <div role="tablist" aria-label="How it works" className="flex flex-col border-zinc-800 lg:border-r">
            {howItWorks.steps.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.label}
                  role="tab"
                  aria-selected={on}
                  aria-controls="how-panel"
                  onClick={() => go(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") go((i + 1) % 3);
                    if (e.key === "ArrowUp") go((i + 2) % 3);
                  }}
                  className={clsx("relative border-b border-zinc-800 px-5 pt-7 text-left sm:px-8 transition-colors", on ? "bg-zinc-950/35 pb-8" : "pb-10 hover:bg-zinc-950/20")}
                >
                  {desktop && <ScrollBar progress={scrollYProgress} index={i} />}
                  {on && !desktop && (
                    <motion.span
                      key={`${active}-${running}`}
                      className="absolute inset-y-0 left-0 w-0.5 origin-top bg-emerald-400"
                      initial={{ scaleY: running ? 0 : 1 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: running ? STEP_MS / 1000 : 0, ease: "linear" }}
                    />
                  )}
                  <span className={clsx("font-mono text-[11px] tracking-[0.1em]", on ? "text-emerald-400" : "text-zinc-600")}>{s.label}</span>
                  <span className={clsx("mt-2.5 block font-display text-2xl font-medium sm:text-3xl tracking-[-0.02em] transition-colors duration-300", on ? "text-zinc-50" : "text-zinc-600 hover:text-zinc-400")}>
                    {s.title}
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        className="block overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: ease.inOut }}
                      >
                        {s.paras.map((p) => (
                          <span key={p} className="mt-2.5 block text-[15px] leading-6 text-zinc-400">{p}</span>
                        ))}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Visual */}
          <div className="relative grid min-h-[440px] place-items-center sm:min-h-[520px] overflow-hidden bg-zinc-950/60">
            <div className="absolute inset-0" aria-hidden>
              {noise.map((b, i) => (
                <span
                  key={i}
                  className="absolute h-3 bg-zinc-800 animate-flicker"
                  style={{ left: b.x, top: b.y, width: b.w, opacity: b.o, animationDelay: `${b.d}s`, animationDuration: `${2 + b.d}s`, animationPlayState: inView ? "running" : "paused" }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                id="how-panel"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: ease.out } }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                className="relative w-[360px] max-w-[90%] rounded border border-emerald-400/70 bg-zinc-950 p-6 shadow-[0_0_40px_rgba(52,211,153,0.12)] font-mono text-[11px]"
              >
                <p className="font-medium tracking-[0.12em] text-zinc-100">{step.card.title}</p>
                <div className="my-3.5 h-px bg-zinc-800" />
                <p className="text-zinc-500">{step.card.sub}</p>
                <motion.ul className="mt-4" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}>
                  {step.card.fields.map(([k, v]) => (
                    <motion.li key={k} variants={{ hidden: { opacity: 0, y: 4 }, show: { opacity: 1, y: 0 } }} className="flex justify-between py-1.5">
                      <span className="text-zinc-500">{k}</span>
                      <span className="text-zinc-200">{v}</span>
                    </motion.li>
                  ))}
                </motion.ul>
                <div className="mt-4 space-y-2">
                  {step.card.bars.map(([label, pct, val], bi) => (
                    <div key={label} className="flex items-center gap-2.5">
                      <span className={clsx("w-[84px]", bi === 0 ? "text-zinc-100" : "text-zinc-500")}>{label}</span>
                      <span className="h-2 w-[130px] bg-zinc-800/60">
                        <motion.span
                          className={clsx("block h-full", bi === 0 ? "bg-emerald-500" : "bg-zinc-600")}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct * 100}%` }}
                          transition={{ duration: 0.6, ease: ease.out, delay: 0.25 }}
                        />
                      </span>
                      <span className={bi === 0 ? "text-emerald-400" : "text-zinc-500"}>{val}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 leading-[18px] text-zinc-500">{step.card.n1}</p>
                <p className="mt-3 leading-[18px] text-zinc-200">{step.card.n2}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
