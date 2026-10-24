import React, { useEffect } from "react";
import { AbsoluteFill, getRemotionEnvironment, useCurrentFrame } from "remotion";
import { SAFE } from "./safe";

// Studio-only guide: the areas the Shorts UI covers, tinted red. Never drawn in a render.
export const SafeGuide: React.FC = () => {
  if (!getRemotionEnvironment().isStudio) return null;
  const tint = "rgba(255,0,60,0.18)";
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: SAFE.y0, background: tint }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: SAFE.y1, bottom: 0, background: tint }} />
      <div style={{ position: "absolute", left: 0, width: SAFE.x0, top: SAFE.y0, height: SAFE.y1 - SAFE.y0, background: tint }} />
      <div style={{ position: "absolute", left: SAFE.x1, right: 0, top: SAFE.y0, height: SAFE.y1 - SAFE.y0, background: tint }} />
      <div style={{ position: "absolute", left: SAFE.x0, top: SAFE.y0, width: SAFE.x1 - SAFE.x0, height: SAFE.y1 - SAFE.y0, outline: "3px dashed rgba(255,0,60,0.7)" }} />
    </AbsoluteFill>
  );
};

// Render-time audit: every visible text element is measured against SAFE each frame and any
// overflow is logged once as "SAFE-ZONE …" (scripts/safe-audit.sh greps for it).
// Mark decorative text that may bleed (e.g. the drifting watermark) with data-safe-ignore.
// An element must be outside on PERSIST distinct frames before it is reported, so entrance
// overshoots (springs, stamps landing at 2×) do not raise false alarms.
const PERSIST = 10;
const reported = new Set<string>();
const seen = new Map<string, Set<number>>();
export const SafeAudit: React.FC = () => {
  const frame = useCurrentFrame();
  useEffect(() => {
    const root = document.querySelector("#remotion-safe-root")?.parentElement ?? document.body;
    const base = root.getBoundingClientRect();
    const k = base.width / 1080 || 1;
    root.querySelectorAll<HTMLElement>("span, div, text, tspan").forEach((el) => {
      if (el.closest("[data-safe-ignore]")) return;
      const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim().length > 0);
      if (!own) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") return;
      let o: HTMLElement | null = el;
      let alpha = 1;
      while (o && o !== root) {
        alpha *= parseFloat(getComputedStyle(o).opacity || "1");
        o = o.parentElement;
      }
      if (alpha < 0.15) return;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const x0 = (r.left - base.left) / k;
      const x1 = (r.right - base.left) / k;
      const y0 = (r.top - base.top) / k;
      const y1 = (r.bottom - base.top) / k;
      const tol = 6;
      const bad = x0 < SAFE.x0 - tol || x1 > SAFE.x1 + tol || y0 < SAFE.y0 - tol || y1 > SAFE.y1 + tol;
      if (!bad) return;
      const text = (el.textContent ?? "").trim().slice(0, 40);
      if (reported.has(text)) return;
      const hits = seen.get(text) ?? new Set<number>();
      hits.add(frame);
      seen.set(text, hits);
      if (hits.size < PERSIST) return;
      reported.add(text);
      // eslint-disable-next-line no-console
      console.warn(`SAFE-ZONE frame ${frame}: "${text}" at x ${Math.round(x0)}–${Math.round(x1)}, y ${Math.round(y0)}–${Math.round(y1)}`);
    });
  }, [frame]);
  return <div id="remotion-safe-root" style={{ display: "none" }} />;
};
