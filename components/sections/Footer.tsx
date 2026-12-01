"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { footer } from "@/lib/content";
import { ease, viewport } from "@/lib/motion";
import { ArvoMark } from "@/components/ui/ArvoMark";
import { SplitWords } from "@/components/ui/SplitWords";

/** Figma: "03 DM questions strip" — Main (py 96) · Legal (py 28) · Perspective (h 360), inside the 1280 rails. */
export function Footer() {
  return (
    <footer className="bg-zinc-900">
      <div className="mx-auto max-w-[1280px] border-x border-zinc-800">
        {/* Main */}
        <div className="flex flex-col items-center border-b border-zinc-800 px-6 py-24 text-center">
          <a href="#" className="flex items-center gap-2 text-zinc-50" aria-label="Arvo home">
            <ArvoMark size={26} /> <span className="text-2xl">Arvo</span>
          </a>
          <SplitWords
            text={footer.title}
            stagger={0.12}
            className="mt-9 font-display text-4xl font-medium sm:text-5xl tracking-[-0.02em] text-zinc-100 md:text-[64px]"
          />
          <div className="mt-11 flex flex-wrap justify-center gap-10 sm:gap-16 md:gap-[120px]">
            {footer.links.map((l) => (
              <a key={l.label} href={l.href} className="group flex flex-col items-center gap-3.5">
                <span className="font-mono text-[13px] text-zinc-500">{l.label}</span>
                <span className="flex items-center gap-2.5 text-xl text-zinc-100 transition-colors group-hover:text-zinc-50">
                  {l.value}
                  <ArrowUpRight className="size-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center gap-2.5 border-b border-zinc-800 py-7 text-[15px] text-zinc-400">
          <p className="px-6 text-center">{footer.legal}</p>
          <p>
            <a href="#" className="hover:text-zinc-200">Privacy policy</a>  ·  <a href="#" className="hover:text-zinc-200">Terms of service</a>
          </p>
        </div>

        {/* Perspective lines */}
        <svg viewBox="0 0 1278 360" className="block h-[360px] w-full" preserveAspectRatio="xMidYMin slice" aria-hidden>
          <defs>
            <linearGradient id="fade" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3F3F46" />
              <stop offset="1" stopColor="#3F3F46" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[[-140, -440], [-60, -300], [-36, -36], [36, 36], [60, 300], [140, 440]].map(([a, b], i) => (
            <motion.line
              key={i}
              x1={639 + a} y1={0} x2={639 + b} y2={360}
              stroke="url(#fade)"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={viewport}
              transition={{ duration: 1.2, ease: ease.out, delay: i * 0.08 }}
            />
          ))}
        </svg>
      </div>
    </footer>
  );
}
