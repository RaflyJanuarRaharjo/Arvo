"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import {
  BarChart3, Check, Copy, Download, FileText, Home, MoreHorizontal, Package, PanelLeft, Plus, Receipt, ReceiptText, Search, Send, Users,
} from "lucide-react";
import { invoices } from "@/lib/content";
import { ArvoMark } from "@/components/ui/ArvoMark";

const tone = {
  emerald: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
} as const;

const navItems = [
  { icon: Home, label: "Dashboard" },
  { icon: FileText, label: "Quotes", count: 3 },
  { icon: ReceiptText, label: "Invoices", count: 12, active: true },
  { icon: Receipt, label: "Receipts" },
  { icon: Users, label: "Clients", count: 28 },
  { icon: Package, label: "Catalog" },
  { icon: BarChart3, label: "PayTrack" },
];

const statuses = [
  ["Paid", "bg-emerald-500", 8],
  ["Partial", "bg-blue-500", 2],
  ["Overdue", "bg-red-500", 1],
  ["Draft", "bg-zinc-400", 3],
] as const;

const items = [
  ["Website maintenance", 1, "Rp1.500.000"],
  ["Landing page update", 2, "Rp800.000"],
  ["Hosting (1 month)", 1, "Rp200.000"],
] as const;

/** Status pill that flips from "Due today" to "Paid" with a small pop. */
function LiveStatus({ paid, size = "sm", paidLabel = "Paid", dueLabel = "Due today" }: { paid: boolean; size?: "sm"; paidLabel?: string; dueLabel?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={paid ? "paid" : "due"}
        initial={{ opacity: 0, scale: 0.7, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.7, y: -4 }}
        transition={{ type: "spring", stiffness: 500, damping: 22 }}
        className={clsx("inline-block rounded-[5px] px-[7px] py-0.5 text-[11px] font-semibold", paid ? tone.emerald : tone.amber, size)}
      >
        {paid ? paidLabel : dueLabel}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * Light-mode Arvo app UI shown inside the hero stage.
 * Story beat (synced with the notification popover at ~1.8s): INV-0231 flips Due → Paid.
 */
export function AppWindow({ paidAt = 2.4 }: { paidAt?: number }) {
  const [paid, setPaid] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setPaid(true), paidAt * 1000);
    return () => clearTimeout(id);
  }, [paidAt]);

  return (
    <div className="w-[1040px] overflow-hidden bg-white text-zinc-900">
      <div className="flex h-[660px]">
        {/* Sidebar */}
        <aside className="w-[232px] shrink-0 border-r border-zinc-200 bg-zinc-50 px-3.5 pt-4">
          <div className="flex items-center gap-2 pb-3.5 pl-1">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <PanelLeft className="ml-auto size-4 text-zinc-400" />
          </div>
          <div className="flex items-center gap-2.5 px-1.5 pt-1.5 pb-3">
            <span className="rounded-[7px] bg-zinc-900 p-1.5"><ArvoMark size={14} className="text-zinc-50" /></span>
            <div className="leading-tight"><p className="text-[13px] font-semibold">Lowkey Studio</p><p className="text-[11px] text-zinc-500">Pro plan</p></div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-[13px] text-zinc-400">
            <Search className="size-3.5" /> <span className="flex-1">Search invoices</span> <span className="text-[11px]">⌘K</span>
          </div>
          <nav className="mt-2.5 space-y-0.5">
            {navItems.map(({ icon: Icon, label, count, active }) => (
              <div key={label} className={clsx("flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px]", active ? "bg-zinc-200/70 font-semibold" : "font-medium text-zinc-600")}>
                <Icon className={clsx("size-4", active ? "text-zinc-900" : "text-zinc-500")} />
                <span className="flex-1">{label}</span>
                {count && <span className="text-xs text-zinc-400">{count}</span>}
              </div>
            ))}
          </nav>
          <p className="mt-4 px-2.5 pb-1 text-xs font-semibold text-zinc-400">Status</p>
          {statuses.map(([l, c, n]) => (
            <div key={l} className="flex items-center gap-2.5 px-2.5 py-[7px] text-[13px] font-medium text-zinc-600">
              <span className={clsx("size-2 rounded-full", c)} /> <span className="flex-1">{l}</span> <span className="text-xs text-zinc-400">{n}</span>
            </div>
          ))}
        </aside>

        {/* Invoice list */}
        <section className="w-[330px] shrink-0 border-r border-zinc-200">
          <div className="flex items-center px-5 pt-[18px] pb-3">
            <h3 className="flex-1 text-lg font-bold">Invoices</h3>
            <span className="flex items-center gap-1 rounded-[7px] bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-zinc-50"><Plus className="size-3" strokeWidth={2.5} />New</span>
          </div>
          <div className="flex gap-4 px-5 pb-2.5 text-xs font-medium text-zinc-400"><span className="font-semibold text-zinc-900">All</span><span>Unpaid</span><span>Paid</span><span>Drafts</span></div>
          <div className="bg-zinc-50 px-5 py-1.5 text-[11px] font-semibold text-zinc-400">Today</div>
          {invoices.map((r) => (
            <motion.div
              key={r.sub}
              className={clsx("relative flex gap-3 border-b border-zinc-100 px-4 py-3.5", "selected" in r && r.selected && "bg-emerald-50")}
              animate={"selected" in r && r.selected && paid ? { backgroundColor: ["#ecfdf5", "#a7f3d0", "#ecfdf5"] } : undefined}
              transition={{ duration: 1 }}
            >
              {"selected" in r && r.selected && (
                <motion.span className="absolute inset-y-0 left-0 w-[3px] origin-top" animate={{ backgroundColor: paid ? "#10b981" : "#f59e0b" }} />
              )}
              <span className={clsx("grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold", tone[r.tone])}>{r.initials}</span>
              <div className="min-w-0 flex-1 space-y-[3px]">
                <div className="flex justify-between"><b className="text-[13px]">{r.name}</b><span className={clsx("text-[11px] font-medium", "selected" in r && r.selected ? "text-emerald-600" : "text-zinc-400")}>{r.time}</span></div>
                <p className="text-xs text-zinc-500">{r.sub}</p>
                <div className="flex items-center justify-between"><span className="font-mono text-[13px] font-medium">{r.amount}</span>{"selected" in r && r.selected ? <LiveStatus paid={paid} /> : <span className={clsx("rounded-[5px] px-[7px] py-0.5 text-[11px] font-semibold", tone[r.tone])}>{r.status}</span>}</div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Invoice detail */}
        <section className="flex-1">
          <div className="flex items-center gap-4 px-6 py-4 text-zinc-500">
            <span className="flex-1 font-mono text-xs text-zinc-400">INV-0231</span>
            <Send className="size-4" /><Download className="size-4" /><Copy className="size-4" /><MoreHorizontal className="size-4" />
          </div>
          <div className="px-8 pt-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold">Website retainer — November</h3>
                <p className="mt-1.5 flex items-center gap-2 text-xs text-zinc-500">finance@kopilokal.id <Check className="size-3 text-emerald-500" strokeWidth={2.5} /></p>
              </div>
              <LiveStatus paid={paid} paidLabel="Paid · 12 Dec" dueLabel="Due · 12 Dec" />
            </div>
            <div className="relative mt-5 rounded-[10px] border border-zinc-200 p-7 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between">
                <span className="flex items-center gap-2 text-[13px] font-bold"><span className="rounded-md bg-zinc-900 p-[5px]"><ArvoMark size={12} className="text-zinc-50" /></span>Lowkey Studio</span>
                <div className="text-right font-mono"><p className="text-[11px] tracking-[0.1em] text-zinc-400">INVOICE</p><p className="text-[13px] font-medium">INV-0231</p></div>
              </div>
              <div className="mt-[18px] flex gap-12 text-xs">
                {[["Billed to", "PT Kopi Lokal"], ["Issued", "28 Nov 2026"], ["Due", "12 Dec 2026"]].map(([k, v]) => (
                  <div key={k}><p className="text-[11px] text-zinc-400">{k}</p><p className="mt-[3px] font-semibold">{v}</p></div>
                ))}
              </div>
              <table className="mt-[18px] w-full text-xs">
                <thead><tr className="border-b border-zinc-200 text-[11px] text-zinc-400"><th className="pb-2 text-left font-normal">Item</th><th className="w-10 pb-2 text-left font-normal">Qty</th><th className="w-28 pb-2 text-right font-normal">Amount</th></tr></thead>
                <tbody>
                  {items.map(([a, q, p]) => (
                    <tr key={a} className="border-b border-zinc-100"><td className="py-[9px] font-medium">{a}</td><td className="text-zinc-500">{q}</td><td className="text-right font-mono font-medium">{p}</td></tr>
                  ))}
                </tbody>
              </table>
              <div className="flex items-center justify-between pt-3.5"><b className="text-[13px]">Total</b><motion.span className="font-mono text-base font-medium" animate={{ color: paid ? "#059669" : "#18181b" }} transition={{ duration: 0.4 }}>Rp2.500.000</motion.span></div>
              <p className="pt-1.5 text-[11px] text-zinc-400">Dua juta lima ratus ribu rupiah</p>
              <AnimatePresence>
                {paid && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
                    animate={{ opacity: 1, scale: 1, rotate: -8 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.25 }}
                    className="absolute right-8 bottom-16 rounded-md border-2 border-emerald-500 px-3 py-1 font-mono text-sm font-bold tracking-[0.2em] text-emerald-600"
                  >
                    PAID
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
