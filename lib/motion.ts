import type { Transition, Variants } from "motion/react";

/** Motion tokens — mirror the "Motion system — global" annotation in Figma. */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const spring = {
  pop: { type: "spring", stiffness: 400, damping: 28 } satisfies Transition,
  soft: { type: "spring", stiffness: 260, damping: 30 } satisfies Transition,
  bouncy: { type: "spring", stiffness: 500, damping: 14 } satisfies Transition,
};

export const dur = { fast: 0.15, base: 0.3, reveal: 0.6, slow: 0.9 };

export const stagger = { text: 0.1, cards: 0.12, list: 0.04 };

/** Default whileInView viewport. */
export const viewport = { once: true, amount: 0.2 } as const;

export const fadeUp = (y = 24, duration = dur.reveal): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration, ease: ease.out } },
});

export const staggerContainer = (staggerChildren = stagger.text, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Idle float loop used by isometric illustrations. */
export const floatLoop = (delay = 0) => ({
  y: [0, -6, 0],
  transition: { duration: 4, ease: ease.inOut, repeat: Infinity, delay },
});
