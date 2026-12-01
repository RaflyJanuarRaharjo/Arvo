"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, FileText, Globe, LayoutGrid, Menu, Receipt, ReceiptText, Wallet, X } from "lucide-react";
import clsx from "clsx";
import { nav } from "@/lib/content";
import { ease } from "@/lib/motion";
import { ArvoMark } from "@/components/ui/ArvoMark";
import { Button } from "@/components/ui/Button";

const featureIcon = { quotely: FileText, invoicer: ReceiptText, receipts: Receipt, paytrack: Wallet } as const;

/**
 * The announcement bar sits in normal flow ABOVE the sticky nav and simply scrolls away.
 * (Collapsing it with JS changed the page height while scrolling, which made the top "jitter".)
 */
export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hysteresis: on at >40px, off at <10px → no flicker around the threshold
  useMotionValueEvent(scrollY, "change", (y) => setScrolled((s) => (s ? y > 10 : y > 40)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const openSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 120);
  };
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <>
      {/* Announcement bar (scrolls away naturally) */}
      <a
        href="#features"
        className="block bg-gradient-to-r from-[#0d9487] to-emerald-700 px-6 py-2 text-center font-mono text-[11px] font-medium tracking-[0.06em] text-zinc-50 uppercase"
      >
        {nav.announcement}
      </a>

      <header className="sticky top-0 z-50 flex justify-center">
        <div
          className={clsx(
            "relative w-full max-w-[1280px] border-b border-zinc-800 transition-[background-color,box-shadow] duration-200 min-[1281px]:border-x",
            scrolled ? "bg-zinc-900/85 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md" : "bg-zinc-900",
          )}
          onMouseLeave={closeSoon}
        >
          <nav className="flex h-16 items-center justify-between px-5 md:h-[76px] md:px-7">
            <div className="flex items-center gap-10">
              <a href="#" className="flex items-center gap-2" aria-label="Arvo home">
                <ArvoMark size={28} className="text-zinc-300" />
                <span className="text-2xl text-white">Arvo</span>
              </a>
              <ul className="hidden items-center gap-1 lg:flex">
                {nav.links.map((l) =>
                  l.dropdown ? (
                    <li key={l.label} onMouseEnter={openSoon}>
                      <button
                        aria-expanded={open}
                        aria-controls="features-menu"
                        onClick={() => setOpen((o) => !o)}
                        className={clsx(
                          "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
                          open ? "bg-zinc-800 text-zinc-50" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50",
                        )}
                      >
                        {l.label}
                        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown className="size-3.5" />
                        </motion.span>
                      </button>
                    </li>
                  ) : (
                    <li key={l.label} onMouseEnter={closeSoon}>
                      <a href={l.href} className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors duration-150 hover:bg-zinc-800 hover:text-zinc-50">
                        {l.label}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-2 hidden items-center gap-1.5 font-mono text-xs text-zinc-400 lg:flex">
                <Globe className="size-4" /> EN
              </span>
              <span className="mr-2 hidden h-5 w-px bg-zinc-800 lg:block" />
              <span className="hidden items-center gap-2 sm:flex">
                <Button variant="outline" href="#">Sign in</Button>
                <Button href="#pricing">Try for free</Button>
              </span>
              <button
                className="grid size-10 place-items-center rounded-lg border border-zinc-800 text-zinc-200 lg:hidden"
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
                onClick={() => setMobile((m) => !m)}
              >
                {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>

          {/* Desktop mega menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                id="features-menu"
                onMouseEnter={openSoon}
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: ease.out }}
                style={{ transformOrigin: "top" }}
                className="absolute inset-x-[-1px] top-full hidden border-x border-b border-zinc-800 bg-zinc-900 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)] lg:block"
              >
                <div className="border-b border-zinc-800 px-7 py-3.5 font-mono text-[11px] tracking-[0.08em] text-zinc-500">FEATURES //</div>
                <motion.div
                  className="grid grid-cols-4 border-b border-zinc-800"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                >
                  {nav.features.map((f, i) => {
                    const Icon = featureIcon[f.key as keyof typeof featureIcon];
                    return (
                      <motion.a
                        key={f.key}
                        href="#features"
                        onClick={() => setOpen(false)}
                        variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                        className={clsx("p-7 transition-colors hover:bg-zinc-800/40", i < 3 && "border-r border-zinc-800")}
                      >
                        <span className={clsx("inline-flex rounded-[7px] p-[5px]", f.color)}>
                          <Icon className="size-[18px] text-white" strokeWidth={2} />
                        </span>
                        <p className="mt-7 text-[17px] font-semibold text-zinc-50">{f.name}</p>
                        <p className="mt-2 text-[13px] leading-5 text-zinc-400">{f.desc}</p>
                        <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                          <span className={clsx("size-1.5", f.color)} /> {f.tag}
                        </p>
                      </motion.a>
                    );
                  })}
                </motion.div>
                <a href="#features" onClick={() => setOpen(false)} className="flex items-center gap-3 px-7 py-4 hover:bg-zinc-800/30">
                  <span className="rounded-lg border border-zinc-700 p-[7px]">
                    <LayoutGrid className="size-4 text-zinc-400" />
                  </span>
                  <span className="text-[15px] font-medium text-zinc-50">All features</span>
                  <span className="flex-1 text-[13px] text-zinc-500">{nav.allFeatures}</span>
                  <span className="font-mono text-[11px] text-zinc-400">View all →</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobile && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: ease.out }}
                className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-zinc-800 bg-zinc-900 px-5 pt-4 pb-10 lg:hidden"
              >
                <p className="font-mono text-[11px] tracking-[0.08em] text-zinc-500">FEATURES //</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {nav.features.map((f) => {
                    const Icon = featureIcon[f.key as keyof typeof featureIcon];
                    return (
                      <a key={f.key} href="#features" onClick={() => setMobile(false)} className="rounded-lg border border-zinc-800 p-3">
                        <span className={clsx("inline-flex rounded-md p-1", f.color)}>
                          <Icon className="size-4 text-white" />
                        </span>
                        <p className="mt-2 text-sm font-semibold text-zinc-50">{f.name}</p>
                      </a>
                    );
                  })}
                </div>
                <ul className="mt-6 divide-y divide-zinc-800 border-y border-zinc-800">
                  {nav.links.filter((l) => !l.dropdown).map((l) => (
                    <li key={l.label}>
                      <a href={l.href} onClick={() => setMobile(false)} className="block py-4 text-lg text-zinc-100">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Button variant="outline" href="#">Sign in</Button>
                  <Button href="#pricing">Try for free</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
