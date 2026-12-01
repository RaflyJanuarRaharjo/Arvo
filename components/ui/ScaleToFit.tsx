"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders a fixed-size design (e.g. the 960×639 mockup) and scales it down
 * to the available width, keeping the aspect ratio. Never scales up.
 */
export function ScaleToFit({ width, height, children, className }: { width: number; height: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={className} style={{ width: "100%", maxWidth: width }}>
      <div style={{ height: height * scale, position: "relative", overflow: "hidden" }}>
        <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }}>{children}</div>
      </div>
    </div>
  );
}
