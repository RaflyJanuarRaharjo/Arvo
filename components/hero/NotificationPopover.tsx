"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { Bell, Check, FileText, Receipt, Settings } from "lucide-react";
import clsx from "clsx";
import { formatIDR, notifications } from "@/lib/content";
import { ease, spring } from "@/lib/motion";

type Note = (typeof notifications)[number];

function CountUp({ to }: { to: number }) {
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => formatIDR(Math.round(n)));
  useEffect(() => {
    const c = animate(v, to, { duration: 0.7, ease: ease.out, delay: 1.7 });
    return c.stop;
  }, [to, v]);
  return <motion.span className="font-mono text-[15px] text-zinc-50">{text}</motion.span>;
}

function Row({ n, index }: { n: Note; index: number }) {
  const hi = "highlight" in n && n.highlight;
  const Icon = n.id === "quote" ? FileText : n.id === "remind" ? Bell : Check;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -6 }}
      animate={{
        opacity: 1,
        y: 0,
        boxShadow: hi ? ["0 0 0 0 rgba(52,211,153,0)", "0 0 0 6px rgba(52,211,153,0.25)", "0 0 0 0 rgba(52,211,153,0)"] : undefined,
      }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: ease.out, delay: index * 0.09, boxShadow: { duration: 0.8, delay: 1.8 } }}
      className={clsx("flex items-center gap-3 rounded-xl px-3 py-2.5", hi && "border border-emerald-700 bg-emerald-950/90")}
    >
      {!hi && <span className="size-1.5 rounded-full bg-emerald-400" />}
      <span className={clsx("grid size-7 place-items-center rounded-full", hi ? "bg-emerald-400" : "bg-zinc-800")}>
        <Icon className={clsx("size-3.5", hi ? "text-zinc-950" : "text-zinc-400")} strokeWidth={2.2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-bold text-zinc-50">{n.title}</p>
        <p className="truncate text-xs text-zinc-400">{n.sub}</p>
      </div>
      {"amount" in n && n.amount && <CountUp to={n.amount} />}
      {"cta" in n && n.cta && (
        <motion.button whileHover={{ filter: "brightness(1.1)" }} whileTap={{ scale: 0.96 }} className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-emerald-950">
          <Receipt className="size-3.5" /> {n.cta}
        </motion.button>
      )}
    </motion.li>
  );
}

/** Dark notification panel hanging from the menu bar. Pushes a new item in every 6s. */
export function NotificationPopover() {
  const [list, setList] = useState<Note[]>(notifications.slice(0, 3));

  useEffect(() => {
    let i = 3;
    const id = setInterval(() => {
      setList((cur) => [notifications[i % notifications.length], ...cur.filter((n) => n.id !== notifications[i % notifications.length].id)].slice(0, 3));
      i++;
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ ...spring.soft, delay: 1.4 }}
      className="absolute top-0 left-[208px] z-30 w-[560px] rounded-b-[22px] bg-zinc-950 px-3 pt-2.5 pb-3 shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-2 px-2 pb-1.5 text-[13px]">
        <b className="text-zinc-50">Arvo</b>
        <span className="flex-1 text-xs text-zinc-500">All ▾</span>
        <Bell className="size-[15px] text-zinc-500" />
        <Settings className="size-[15px] text-zinc-500" />
      </div>
      <ul className="space-y-1">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((n, i) => (
            <Row key={n.id} n={n} index={i} />
          ))}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
