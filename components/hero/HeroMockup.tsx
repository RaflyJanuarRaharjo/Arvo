"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Wifi } from "lucide-react";
import { ease, spring } from "@/lib/motion";
import { ArvoMark } from "@/components/ui/ArvoMark";
import { AppWindow } from "./AppWindow";
import { ScaleToFit } from "@/components/ui/ScaleToFit";
import { NotificationPopover } from "./NotificationPopover";

/**
 * Figma: "Desktop" 960×639 — wallpaper, menu bar (h31, zinc-950),
 * app window 933×585 @ top 73 (r12), notification popover (left 208, w560), dock (bottom 4).
 * Dock icons live in /public/dock (cropped from the provided dock reference).
 */
const dock = [
  { label: "Finder", src: "/dock/finder.png" },
  { label: "Books", src: "/dock/books.png" },
  { label: "Calendar", src: "/dock/calendar.png" },
  { label: "Arvo", src: "/dock/arvo.png" },
];

export function HeroMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0.4, 1], [0, -40]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: ease.out, delay: 0.6 }}
      className="w-full max-w-[960px]"
    >
      <ScaleToFit width={960} height={639}>
      <motion.div style={{ y }} className="relative h-[639px] w-[960px] overflow-hidden">
        {/* Wallpaper (CSS stand-in for the Figma image) */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,#3b2a8f_0%,transparent_60%),radial-gradient(90%_80%_at_90%_10%,#7a2fb5_0%,transparent_55%),linear-gradient(180deg,#2a1d6e_0%,#5b2a9a_55%,#c0569b_100%)]" />

        {/* Menu bar */}
        <div className="absolute inset-x-0 top-0 z-10 flex h-[31px] items-center gap-[22px] bg-zinc-950 px-6 text-[13px] text-zinc-50">
          <ArvoMark size={14} />
          <b>Arvo</b>
          {["File", "Edit", "View", "Invoice", "Client", "Window"].map((m) => (
            <span key={m}>{m}</span>
          ))}
          <span className="flex-1" />
          <span className="font-medium">3 due</span>
          <span className="relative h-[11px] w-[22px] rounded-[3px] border border-zinc-50">
            <span className="absolute top-px left-px h-[7px] w-[15px] rounded-[1.5px] bg-zinc-50" />
          </span>
          <Wifi className="size-4" />
          <span className="whitespace-pre">Tue Dec 1  9:41 AM</span>
        </div>

        {/* App window (HTML build of the Figma "App 1" image, scaled into its 933×585 slot) */}
        <div className="absolute top-[73px] left-[calc(50%+1.5px)] h-[585px] w-[933px] -translate-x-1/2 overflow-hidden rounded-xl bg-white">
          <div className="origin-top-left scale-[0.897]">
            <AppWindow />
          </div>
        </div>

        <NotificationPopover />

        {/* Dock */}
        <motion.div
          className="absolute bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-end gap-3 rounded-[26px] border border-white/40 bg-[#cccccc]/90 px-2.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 1.2 } } }}
        >
          <div className="flex items-end gap-2">
            {dock.map((a) => (
              <DockIcon key={a.label} label={a.label} src={a.src} />
            ))}
          </div>
          <span className="mb-1 h-[60px] w-px self-center bg-black/15" />
          <DockIcon label="Trash" src="/dock/trash.png" w={50} h={62} />
        </motion.div>
      </motion.div>
      </ScaleToFit>
    </motion.div>
  );
}

/** Dock tile with macOS-style hover magnify + running-app dot for Arvo. */
function DockIcon({ label, src, w = 64, h = 64 }: { label: string; src: string; w?: number; h?: number }) {
  return (
    <motion.div
      title={label}
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
      whileHover={{ scale: 1.25, y: -10 }}
      transition={spring.pop}
      className="relative flex origin-bottom flex-col items-center"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} width={w} height={h} draggable={false} className="select-none" style={{ width: w, height: h }} />
      {label === "Arvo" && <span className="absolute -bottom-1.5 size-1 rounded-full bg-zinc-700" />}
    </motion.div>
  );
}
