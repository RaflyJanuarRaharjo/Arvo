import type { Transition, Variants } from "motion/react";
import type { Scene } from "./iso";
import { ease, spring } from "@/lib/motion";

const G = "#34D399", G2 = "#10B981", G3 = "#059669";

/**
 * Every animated piece is wrapped twice:
 *   k.group("name", () => k.group("nameLoop", ...))
 * "name"     → plays once when the card enters the viewport (entry)
 * "nameLoop" → runs forever after the entry (idle loop)
 */

/* ---------------- Problem section ---------------- */

export const docs: Scene = (k) => {
  k.box(20, 10, 0, 110, 150, 3, "#1F1F23"); k.box(10, 5, 14, 110, 150, 3, "#232327");
  k.group("top", () => k.group("topLoop", () => {
    k.box(0, 0, 28, 110, 150, 3, "#2A2A2E", "#1F1F23", "#18181B", "#71717A");
    const z = 31;
    k.group("headerLoop", () => k.poly([[12, 12, z], [60, 12, z], [60, 36, z], [12, 36, z]], G, G));
    for (let i = 0; i < 6; i++) { const yy = 56 + i * 14; k.line([12, yy, z], [i % 2 ? 70 : 98, yy, z], "#71717A", 1.4); }
    k.line([12, 140, z], [50, 140, z], "#A1A1AA", 2); k.line([70, 140, z], [98, 140, z], G, 2);
  }));
};

export const calendar: Scene = (k) => {
  k.box(0, 0, 0, 150, 150, 12, "#27272A", "#1F1F23", "#18181B", "#71717A");
  const z = 12, c = 150 / 4;
  for (let i = 1; i < 4; i++) { k.line([i * c, 0, z], [i * c, 150, z], "#3F3F46"); k.line([0, i * c, z], [150, i * c, z], "#3F3F46"); }
  k.poly([[c + 4, 2 * c + 4, z], [2 * c - 4, 2 * c + 4, z], [2 * c - 4, 3 * c - 4, z], [c + 4, 3 * c - 4, z]], "#3F3F46", "#52525B");
  k.group("cell", () => k.group("cellLoop", () => k.poly([[2 * c + 4, c + 4, z], [3 * c - 4, c + 4, z], [3 * c - 4, 2 * c - 4, z], [2 * c + 4, 2 * c - 4, z]], G, G)));
  k.group("rings", () => {
    k.box(30, -14, 12, 8, 8, 26, "#A1A1AA", "#71717A", "#52525B", "#A1A1AA");
    k.box(110, -14, 12, 8, 8, 26, "#A1A1AA", "#71717A", "#52525B", "#A1A1AA");
  });
};

export const plank: Scene = (k) => {
  k.line([0, 64, 0], [0, 64, -90]); k.line([250, 64, 0], [250, 64, -90]); k.line([250, 0, 0], [250, 0, -70]);
  k.box(0, 0, 0, 250, 64, 7, "#2A2A2E", "#1F1F23", "#18181B", "#71717A");
  for (let i = 1; i < 14; i++) { const x = (i * 250) / 14; k.line([x, 4, 7], [x, 60, 7], "#3F3F46"); }
  for (const [x, y] of [[6, 6], [244, 6], [244, 58], [6, 58]]) k.dot([x, y, 7], 2.2, "#A1A1AA");
  // scanner light travelling along the plank
  k.group("scanLoop", () => { k.line([10, 4, 7.5], [10, 60, 7.5], G, 3); k.line([10, 4, 7.5], [10, 60, 7.5], "rgba(52,211,153,0.35)", 9); });
};

/* ---------------- Features bento ---------------- */

export const quotely: Scene = (k) => {
  k.group("phone", () => {
    k.shadow(-20, 90, 50, 90); k.box(-20, 90, 0, 50, 90, 8, "#232327", "#1F1F23", "#18181B", "#71717A");
    k.group("bubble1Loop", () => k.bubble(-12, 98, 8, 32, 20, "#3F3F46", "#A1A1AA"));
    k.group("bubble2Loop", () => k.bubble(-6, 128, 8, 32, 20, "#A1A1AA"));
  });
  k.shadow(54, 44, 90, 120); k.box(54, 44, 0, 90, 120, 6, "#1F1F23", "#1C1C1F", "#18181B", "#3F3F46"); k.sheet(50, 40, 6, "quote");
  k.group("arrow", () => k.group("arrowLoop", () => { k.line([150, 96, 2], [196, 50, 2], G, 3); k.poly([[196, 40, 2], [206, 40, 2], [196, 60, 2]], G, G); }));
  k.group("badge", () => k.group("badgeLoop", () => { k.box(300, -110, 0, 30, 30, 30, G, G2, G3, G); k.line([306, -95, 30], [312, -90, 30], "#09090B", 2.5); k.line([312, -90, 30], [324, -104, 30], "#09090B", 2.5); }));
  k.group("invoice", () => k.group("invoiceLoop", () => { k.shadow(212, -62, 90, 120); k.box(212, -62, 0, 90, 120, 4, "#1F1F23"); k.box(206, -66, 8, 90, 120, 4, "#232327"); k.sheet(200, -70, 16, "invoice"); }));
  k.group("coins", () => {
    k.group("coinALoop", () => k.coins(360, 10, 0, 13, 3, "#A1A1AA", "#52525B"));
    k.group("coinBLoop", () => k.coins(330, 40, 0, 13, 5));
    k.group("coinCLoop", () => k.coins(300, 80, 0, 10, 2));
  });
};

export const invoicer: Scene = (k) => {
  k.group("swatches", () => {
    k.group("sw1Loop", () => k.box(-50, -60, 0, 22, 22, 14, G, G2, G3, G));
    k.group("sw2Loop", () => k.box(-50, -32, 0, 22, 22, 10, "#60A5FA", "#3B82F6", "#1D4ED8", "#60A5FA"));
    k.group("sw3Loop", () => k.box(-50, -4, 0, 22, 22, 6, "#F472B6", "#EC4899", "#BE185D", "#F472B6"));
  });
  k.shadow(140, -60, 50, 70); k.box(140, -60, 0, 50, 70, 10, "#27272A", "#1F1F23", "#18181B", "#71717A");
  k.poly([[146, -54, 10], [184, -54, 10], [184, -40, 10], [146, -40, 10]], "#09090B", "#3F3F46");
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const key = () => k.box(147 + c * 12, -34 + r * 13, 10, 8, 8, 3, c === 2 && r === 2 ? G : "#3F3F46", "#27272A", "#18181B", "#52525B");
    if (c === 2 && r === 2) k.group("keyLoop", key); else key();
  }
  k.group("stack", () => {
    k.shadow(20, 10, 110, 150); k.box(20, 10, 0, 110, 150, 3, "#1F1F23"); k.box(10, 5, 12, 110, 150, 3, "#232327");
    k.box(0, 0, 24, 110, 150, 3, "#2A2A2E", "#1F1F23", "#18181B", "#71717A");
    const z = 27;
    k.group("brandLoop", () => k.poly([[12, 12, z], [44, 12, z], [44, 36, z], [12, 36, z]], G, G));
    k.line([60, 16, z], [98, 16, z], "#A1A1AA", 2); k.line([72, 26, z], [98, 26, z], "#71717A", 1.4);
    for (let i = 0; i < 6; i++) { const yy = 54 + i * 13; k.line([12, yy, z], [i % 2 ? 66 : 76, yy, z], "#71717A", 1.4); k.line([84, yy, z], [98, yy, z], "#A1A1AA", 1.4); }
    k.line([12, 140, z], [50, 140, z], "#A1A1AA", 2); k.line([70, 140, z], [98, 140, z], G, 2);
  });
  k.shadow(150, 40, 26, 26);
  k.group("stamp", () => k.group("stampLoop", () => { k.box(150, 40, 0, 26, 26, 22, "#3F3F46", "#27272A", "#18181B", "#71717A"); k.box(146, 36, 22, 34, 34, 6, "#A1A1AA", "#71717A", "#52525B", "#A1A1AA"); }));
};

export const paytrack: Scene = (k) => {
  k.shadow(-50, -70, 80, 70); k.box(-50, -70, 0, 80, 70, 8, "#27272A", "#1F1F23", "#18181B", "#71717A");
  for (let i = 1; i < 4; i++) k.line([-50 + i * 20, -66, 8], [-50 + i * 20, -4, 8], "#3F3F46");
  for (let j = 1; j < 3; j++) k.line([-46, -70 + j * 23, 8], [26, -70 + j * 23, 8], "#3F3F46");
  k.group("dueLoop", () => k.poly([[-8, -45, 8], [8, -45, 8], [8, -27, 8], [-8, -27, 8]], G, G));
  k.box(-38, -76, 8, 6, 6, 14, "#A1A1AA", "#71717A", "#52525B", "#A1A1AA"); k.box(10, -76, 8, 6, 6, 14, "#A1A1AA", "#71717A", "#52525B", "#A1A1AA");
  k.shadow(200, -60, 30, 30);
  k.group("bell", () => k.group("bellLoop", () => { k.box(200, -60, 0, 30, 30, 24, "#F87171", "#EF4444", "#B91C1C", "#F87171"); k.dot([215, -45, 26], 3, "#18181B"); }));
  k.shadow(0, 0, 190, 120); k.box(0, 0, 0, 190, 120, 8, "#27272A", "#1F1F23", "#18181B", "#71717A");
  for (let i = 1; i < 7; i++) k.line([i * 27, 6, 8], [i * 27, 114, 8], "#3F3F46");
  k.line([10, 30, 8], [180, 30, 8], "#52525B", 1.2);
  const bars: [number, number, string, string, string][] = [[14, 74, G, G2, G3], [46, 56, G, G2, G3], [78, 40, "#A1A1AA", "#71717A", "#52525B"], [110, 30, "#A1A1AA", "#71717A", "#52525B"], [142, 18, "#F87171", "#EF4444", "#B91C1C"]];
  bars.forEach(([x, h, t, s, f], i) => k.group(`bar${i}`, () => k.group(`bar${i}Loop`, () => k.box(x, 44, 8, 20, 22, h, t, s, f, t))));
  k.group("coins", () => { k.group("coinALoop", () => k.coins(210, 40, 0, 13, 6)); k.group("coinBLoop", () => k.coins(225, 90, 0, 11, 3, "#A1A1AA", "#52525B")); });
};

export const receipts: Scene = (k) => {
  const x0 = 14, x1 = 76;
  k.group("badge", () => k.group("badgeLoop", () => { k.box(-60, -90, 0, 32, 32, 32, G, G2, G3, G); k.line([-54, -74, 32], [-48, -69, 32], "#09090B", 2.5); k.line([-48, -69, 32], [-36, -83, 32], "#09090B", 2.5); }));
  k.group("phone", () => {
    k.shadow(150, -90, 60, 110); k.box(150, -90, 0, 60, 110, 8, "#18181B", "#1F1F23", "#18181B", "#71717A");
    k.poly([[156, -84, 8], [204, -84, 8], [204, 14, 8], [156, 14, 8]], "#0C0C0E", "#3F3F46");
    k.group("msg1Loop", () => k.bubble(162, -76, 8, 36, 18, "#3F3F46", "#A1A1AA"));
    k.group("msg2Loop", () => k.bubble(164, -46, 8, 36, 18, G));
    k.group("msg3Loop", () => k.bubble(162, -16, 8, 30, 16, "#3F3F46", "#A1A1AA"));
  });
  k.group("coins", () => k.group("coinALoop", () => k.coins(260, -30, 0, 14, 6)));
  k.shadow(0, 0, 90, 70); k.box(0, 0, 0, 90, 70, 40, "#2A2A2E", "#1F1F23", "#18181B", "#71717A");
  k.group("ledLoop", () => k.poly([[60, 10, 40], [80, 10, 40], [80, 24, 40], [60, 24, 40]], G, G));
  k.line([10, 20, 40], [46, 20, 40], "#52525B", 1.4); k.line([10, 32, 40], [36, 32, 40], "#52525B", 1.4);
  k.group("stripLoop", () => {
    k.poly([[x0, 70, 24], [x1, 70, 24], [x1, 210, 0], [x0, 210, 0]], "#D4D4D8", "#A1A1AA");
    for (let i = 1; i < 9; i++) { const t = i / 10, y = 70 + 140 * t, z = 24 * (1 - t); k.line([x0 + 8, y, z], [x0 + (i % 3 ? 40 : 54), y, z], "#71717A", 1.2); }
    k.poly([[x0 + 28, 158, 8], [x1 - 6, 158, 8], [x1 - 6, 180, 5], [x0 + 28, 180, 5]], "none", G3, 1.6);
    k.line([x0 + 8, 196, 2], [x0 + 30, 196, 2], "#18181B", 2); k.line([x0 + 40, 196, 2], [x1 - 8, 196, 2], G3, 2);
  });
  k.poly([[x0, 66, 26], [x1, 66, 26], [x1, 70, 24], [x0, 70, 24]], "#09090B", "#52525B");
  k.shadow(160, 60, 70, 46); k.box(160, 60, 0, 70, 46, 4, "#3F3F46", "#27272A", "#18181B", "#71717A");
  k.poly([[166, 66, 4], [180, 66, 4], [180, 76, 4], [166, 76, 4]], "#A1A1AA", "#A1A1AA"); k.line([166, 96, 4], [214, 96, 4], "#71717A", 2);
  k.group("coins2", () => { k.group("coinBLoop", () => k.coins(285, 10, 0, 14, 4)); k.group("coinCLoop", () => k.coins(260, 40, 0, 11, 2, "#A1A1AA", "#52525B")); });
};

/* ---------------- Animation library ---------------- */

type KF = Record<string, (number | string)[]>;

/** Idle loop: keyframes run forever once the card is in view. */
const loop = (kf: KF, duration: number, delay = 0, extra: Transition = {}): Variants => {
  const hidden: Record<string, number | string> = {};
  for (const [k, v] of Object.entries(kf)) hidden[k] = v[0];
  return { hidden, show: { ...kf, transition: { duration, delay, repeat: Infinity, ease: ease.inOut, ...extra } } };
};
const bob = (amp = 5, d = 3, delay = 0) => loop({ y: [0, -amp, 0] }, d, delay);
const pulse = (d = 1.8, delay = 0) => loop({ opacity: [1, 0.35, 1] }, d, delay);

/** Entry: plays once. */
const pop = (delay = 0): Variants => ({ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { ...spring.bouncy, delay } } });
const drop = (delay = 0): Variants => ({ hidden: { opacity: 0, y: -30 }, show: { opacity: 1, y: 0, transition: { ...spring.pop, delay } } });
const lift = (delay = 0): Variants => ({ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.out, delay } } });
const slideIn = (delay = 0): Variants => ({ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: ease.out, delay } } });

/** Chat bubble that appears, holds and fades in a staggered loop. */
const message = (i: number, cycle = 4.5) =>
  loop({ opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 0] }, cycle, 0, { times: [0, 0.1 + i * 0.15, 0.2 + i * 0.15, 0.85, 1], ease: "easeOut" });

/** Iso translation along the world X axis (cos30, sin30). */
const scan: Variants = {
  hidden: { x: 0, y: 0, opacity: 0 },
  show: { x: [0, 199], y: [0, 115], opacity: [0, 1, 1, 0], transition: { duration: 2.6, repeat: Infinity, ease: "linear", repeatDelay: 0.6, opacity: { times: [0, 0.1, 0.85, 1], duration: 2.6, repeat: Infinity, repeatDelay: 0.6 } } },
};

export const sceneParts: Record<string, Record<string, Variants>> = {
  docs: { top: drop(0.4), topLoop: bob(5, 3.2, 1.2), headerLoop: pulse(2.2, 1) },
  calendar: { cell: pop(0.6), cellLoop: pulse(1.6, 1.2), rings: drop(0.3) },
  plank: { scanLoop: scan },

  quotely: {
    phone: lift(0),
    bubble1Loop: message(0), bubble2Loop: message(1),
    arrow: slideIn(0.3),
    arrowLoop: loop({ x: [0, 6, 0], y: [0, -3.5, 0] }, 1.6, 1),
    invoice: lift(0.6), invoiceLoop: bob(6, 3.4, 1.2),
    badge: pop(1), badgeLoop: loop({ y: [0, -6, 0], rotate: [0, 4, 0] }, 2.4, 1.6),
    coins: drop(1.1), coinALoop: bob(3, 2.2, 1.5), coinBLoop: bob(4, 2.6, 1.7), coinCLoop: bob(3, 2, 1.9),
  },
  invoicer: {
    swatches: drop(0.1), sw1Loop: bob(6, 2.4, 0.8), sw2Loop: bob(6, 2.4, 1.0), sw3Loop: bob(6, 2.4, 1.2),
    stack: lift(0), brandLoop: pulse(2.4, 1),
    keyLoop: pulse(1.2, 0.8),
    stamp: drop(0.5),
    stampLoop: loop({ y: [0, -14, 2, 0, 0] }, 2.6, 1.2, { times: [0, 0.35, 0.5, 0.6, 1] }),
  },
  paytrack: {
    ...Object.fromEntries([0, 1, 2, 3, 4].flatMap((i) => [
      [`bar${i}`, { hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.7, ease: ease.out, delay: 0.2 + i * 0.08 } } } as Variants],
      [`bar${i}Loop`, loop({ scaleY: [1, 0.7 + (i % 2) * 0.1, 1] }, 2.4 + i * 0.35, 1.2 + i * 0.1)],
    ])),
    dueLoop: pulse(1.4, 0.8),
    bell: pop(0.8),
    bellLoop: loop({ rotate: [0, 14, -12, 8, -5, 0] }, 0.9, 1.4, { repeatDelay: 2.4, ease: "easeInOut" }),
    coins: drop(0.9), coinALoop: bob(4, 2.6, 1.4), coinBLoop: bob(3, 2.2, 1.6),
  },
  receipts: {
    stripLoop: loop(
      { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)", "inset(0 0 0% 0)", "inset(0 0 100% 0)"] },
      5, 0.3, { times: [0, 0.45, 0.9, 1], ease: "linear" },
    ),
    ledLoop: pulse(0.8, 0.3),
    badge: pop(1.4), badgeLoop: loop({ scale: [1, 1.08, 1] }, 1.8, 2),
    phone: lift(0.1), msg1Loop: message(0, 5), msg2Loop: message(1, 5), msg3Loop: message(2, 5),
    coins: drop(1), coinALoop: bob(4, 2.6, 1.6),
    coins2: drop(1.15), coinBLoop: bob(3, 2.2, 1.8), coinCLoop: bob(3, 2, 2),
  },
};

export const scenes = { docs, calendar, plank, quotely, invoicer, paytrack, receipts };
