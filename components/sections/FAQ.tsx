"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { faq } from "@/lib/content";
import { ease, spring, viewport } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArvoMark } from "@/components/ui/ArvoMark";

function Typing() {
  return (
    <span className="flex gap-1 rounded-xl bg-zinc-50 px-4 py-3.5" aria-label="Arvo is typing">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="size-1.5 rounded-full bg-zinc-400" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />
      ))}
    </span>
  );
}

/** Chat-style FAQ: clicking a pill morphs it into the question bubble, then Arvo "types" the answer. */
export function FAQ() {
  const [current, setCurrent] = useState(0);
  const [typing, setTyping] = useState(true);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!seen) return;
    setTyping(true);
    const id = setTimeout(() => setTyping(false), 1000);
    return () => clearTimeout(id);
  }, [current, seen]);

  const item = faq.items[current];

  return (
    <Section id="faq">
      <SectionHeader eyebrow={faq.eyebrow} title={faq.title} sub={faq.sub} />
      <LayoutGroup>
        <motion.div
          className="mx-auto w-full max-w-[860px] px-5 pt-12 pb-20 sm:px-6 md:pt-[72px] md:pb-[120px]"
          onViewportEnter={() => setSeen(true)}
          viewport={viewport}
        >
          {/* Thread */}
          <div className="min-h-[260px]" aria-live="polite">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`q-${current}`}
                layoutId={`faq-${current}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring.soft}
                className="inline-block rounded-xl bg-zinc-800 px-5 py-4 text-lg font-medium text-zinc-50 md:px-7 md:py-[22px] md:text-[22px]"
              >
                {item.q}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-end justify-end gap-4">
              <AnimatePresence mode="wait">
                {typing ? (
                  <motion.div key="typing" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                    <Typing />
                  </motion.div>
                ) : (
                  <motion.p
                    key={`a-${current}`}
                    initial={{ opacity: 0, y: 12, x: 16 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: ease.out }}
                    className="max-w-[540px] rounded-xl bg-zinc-50 px-5 py-4 text-[15px] leading-6 text-zinc-900 md:px-7 md:py-6 md:text-base"
                  >
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={viewport}
                transition={{ ...spring.bouncy, delay: 0.4 }}
                className="grid size-9 shrink-0 place-items-center rounded-md bg-emerald-400"
              >
                <ArvoMark size={20} className="text-zinc-950" />
              </motion.span>
            </div>
          </div>

          {/* Also asked */}
          <p className="mt-[72px] text-sm text-zinc-500">Also asked</p>
          <ul className="mt-5 flex flex-col items-start gap-3">
            {faq.items.map((f, i) =>
              i === current ? null : (
                <li key={f.q}>
                  <motion.button
                    layoutId={`faq-${i}`}
                    transition={spring.soft}
                    onClick={() => setCurrent(i)}
                    aria-expanded={false}
                    className="rounded-xl border border-zinc-700 px-5 py-4 text-left text-base font-medium md:px-7 md:py-5 md:text-xl text-zinc-100 transition-colors duration-150 hover:border-zinc-500 hover:bg-zinc-800/40"
                  >
                    {f.q}
                  </motion.button>
                </li>
              ),
            )}
          </ul>
        </motion.div>
      </LayoutGroup>
    </Section>
  );
}
