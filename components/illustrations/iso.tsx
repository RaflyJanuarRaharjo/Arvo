"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/**
 * Tiny isometric SVG engine (same projection used to draw the Figma art).
 * World (x, y, z) → screen: x' = (x - y)·cos30, y' = (x + y)·sin30 - z
 * Scenes call helpers on `k`; `k.group(name, fn)` wraps parts so they can be animated.
 */

type Pt = [number, number, number];
type Node = { kind: "el"; el: ReactNode } | { kind: "group"; name: string; children: Node[] };

export type IsoKit = ReturnType<typeof createKit>;

const C = 0.866;
const proj = (x: number, y: number, z: number): [number, number] => [(x - y) * C, (x + y) * 0.5 - z];

function createKit() {
  const root: Node[] = [];
  const stack: Node[][] = [root];
  const bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  let key = 0;
  let track = true;

  const P = (x: number, y: number, z: number) => {
    const p = proj(x, y, z);
    if (track) {
      bounds.minX = Math.min(bounds.minX, p[0]); bounds.maxX = Math.max(bounds.maxX, p[0]);
      bounds.minY = Math.min(bounds.minY, p[1]); bounds.maxY = Math.max(bounds.maxY, p[1]);
    }
    return p;
  };
  const push = (el: ReactNode) => stack[stack.length - 1].push({ kind: "el", el });
  const pts = (ps: Pt[]) => ps.map((p) => P(...p).map((v) => v.toFixed(1)).join(",")).join(" ");

  const k = {
    poly(ps: Pt[], fill: string, stroke = "#52525B", sw = 1) {
      push(<polygon key={key++} points={pts(ps)} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />);
    },
    line(a: Pt, b: Pt, stroke = "#52525B", sw = 1) {
      const A = P(...a), B = P(...b);
      push(<line key={key++} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={stroke} strokeWidth={sw} strokeLinecap="round" />);
    },
    dot(p: Pt, r: number, fill: string) {
      const A = P(...p);
      push(<circle key={key++} cx={A[0]} cy={A[1]} r={r} fill={fill} />);
    },
    box(x: number, y: number, z: number, w: number, d: number, h: number, top = "#27272A", side = "#1F1F23", front = "#18181B", stroke = "#52525B") {
      k.poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], front, stroke);
      k.poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], side, stroke);
      k.poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top, stroke);
    },
    coins(x: number, y: number, z: number, r: number, n: number, top = "#34D399", side = "#059669") {
      const rx = r * 1.22, ry = r * 0.71;
      for (let i = 0; i < n; i++) {
        const zz = z + i * 5;
        const A = P(x, y, zz), B = P(x, y, zz + 5);
        P(x - r, y - r, zz); P(x + r, y + r, zz + 5);
        push(<path key={key++} d={`M${A[0] - rx},${A[1]} A${rx},${ry} 0 0 0 ${A[0] + rx},${A[1]} L${B[0] + rx},${B[1]} L${B[0] - rx},${B[1]} Z`} fill={side} stroke="#18181B" strokeWidth={0.8} />);
        push(<ellipse key={key++} cx={B[0]} cy={B[1]} rx={rx} ry={ry} fill={top} stroke="#18181B" strokeWidth={0.8} />);
      }
    },
    shadow(x: number, y: number, w: number, d: number) {
      track = false;
      const ps = pts([[x + 6, y + 6, 0], [x + w + 6, y + 6, 0], [x + w + 6, y + d + 6, 0], [x + 6, y + d + 6, 0]]);
      track = true;
      push(<polygon key={key++} points={ps} fill="#000" fillOpacity={0.35} />);
    },
    sheet(x: number, y: number, z: number, variant: "quote" | "invoice", w = 90, d = 120) {
      const G = "#34D399";
      k.box(x, y, z, w, d, 3, "#2A2A2E", "#1F1F23", "#18181B", "#71717A");
      const t = z + 3;
      const head = variant === "quote" ? "#52525B" : G;
      k.poly([[x + 8, y + 8, t], [x + 46, y + 8, t], [x + 46, y + 22, t], [x + 8, y + 22, t]], head, head);
      for (let i = 0; i < 5; i++) { const yy = y + 34 + i * 12; k.line([x + 8, yy, t], [x + (i % 2 ? w - 32 : w - 12), yy, t], "#71717A", 1.3); }
      k.line([x + 8, y + d - 12, t], [x + 40, y + d - 12, t], "#A1A1AA", 2);
      k.line([x + w - 32, y + d - 12, t], [x + w - 8, y + d - 12, t], variant === "quote" ? "#A1A1AA" : G, 2);
    },
    bubble(x: number, y: number, z: number, w: number, d: number, fill: string, lines = "#18181B") {
      k.box(x, y, z, w, d, 3, fill, fill, fill, "#18181B");
      k.poly([[x + 4, y + d, z + 3], [x + 14, y + d, z + 3], [x + 2, y + d + 9, z + 3]], fill, "#18181B");
      k.line([x + 6, y + 7, z + 3], [x + w - 8, y + 7, z + 3], lines, 1.4);
      k.line([x + 6, y + 14, z + 3], [x + w - 16, y + 14, z + 3], lines, 1.4);
    },
    group(name: string, fn: () => void) {
      const g: Node = { kind: "group", name, children: [] };
      stack[stack.length - 1].push(g);
      stack.push(g.children);
      fn();
      stack.pop();
    },
  };
  return { k, root, bounds };
}

export type Scene = (k: IsoKit["k"]) => void;

function renderNodes(nodes: Node[], parts: Record<string, Variants>): ReactNode[] {
  return nodes.map((n, i) =>
    n.kind === "el" ? (
      n.el
    ) : (
      <motion.g key={`g-${n.name}-${i}`} data-part={n.name} variants={parts[n.name]} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        {renderNodes(n.children, parts)}
      </motion.g>
    ),
  );
}

/** Renders a scene. `grid` adds a full-bleed iso floor grid behind it. */
export function IsoArt({
  scene,
  parts = {},
  grid = false,
  pad = 12,
  className,
}: {
  scene: Scene;
  parts?: Record<string, Variants>;
  grid?: boolean;
  pad?: number;
  className?: string;
}) {
  const { k, root, bounds } = createKit();
  scene(k);
  const vb = [bounds.minX - pad, bounds.minY - pad, bounds.maxX - bounds.minX + pad * 2, bounds.maxY - bounds.minY + pad * 2];

  const gridLines: ReactNode[] = [];
  if (grid) {
    for (let i = -1200; i <= 1200; i += 24) {
      const a = proj(i, -1200, 0), b = proj(i, 1200, 0), c = proj(-1200, i, 0), d = proj(1200, i, 0);
      gridLines.push(<line key={`a${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />, <line key={`b${i}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />);
    }
  }

  return (
    <svg viewBox={vb.join(" ")} preserveAspectRatio="xMidYMid meet" className={className} style={{ overflow: "visible" }} aria-hidden>
      {grid && <g stroke="#232327" strokeWidth={0.8}>{gridLines}</g>}
      {renderNodes(root, parts)}
    </svg>
  );
}
