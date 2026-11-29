"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const LINE_MS = 750;
const PAUSE_MS = 3200;

function subscribeMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type Line = {
  left: number;
  top: number;
  width: number;
};

function mergeLineRects(rects: DOMRect[], root: DOMRect): Line[] {
  const rows: { top: number; left: number; right: number; bottom: number }[] = [];

  [...rects]
    .filter((rect) => rect.width > 2 && rect.height > 2)
    .sort((a, b) => a.top - b.top || a.left - b.left)
    .forEach((rect) => {
      const last = rows.at(-1);
      if (last && Math.abs(rect.top - last.top) < 8) {
        last.left = Math.min(last.left, rect.left);
        last.right = Math.max(last.right, rect.right);
        last.bottom = Math.max(last.bottom, rect.bottom);
        return;
      }
      rows.push({ top: rect.top, left: rect.left, right: rect.right, bottom: rect.bottom });
    });

  return rows.map((row) => ({
    left: Math.round(row.left - root.left),
    top: Math.round(row.bottom - root.top - 4),
    width: Math.round(row.right - row.left),
  }));
}

export function SnakeCopy({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [cycle, setCycle] = useState(0);
  const reduced = useSyncExternalStore(subscribeMotion, getReducedMotion, () => false);

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    const rootRect = root.getBoundingClientRect();
    const collected: DOMRect[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent?.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      collected.push(...range.getClientRects());
    }

    const next = mergeLineRects(collected, rootRect);
    setLines((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const runMeasure = () => {
      requestAnimationFrame(measure);
    };

    runMeasure();
    void document.fonts.ready.then(runMeasure);
    const delayed = window.setTimeout(runMeasure, 1200);
    root.addEventListener("animationend", runMeasure);

    const observer = new ResizeObserver(runMeasure);
    observer.observe(root);
    window.addEventListener("resize", runMeasure);

    return () => {
      window.clearTimeout(delayed);
      root.removeEventListener("animationend", runMeasure);
      observer.disconnect();
      window.removeEventListener("resize", runMeasure);
    };
  }, [measure]);

  useEffect(() => {
    if (reduced || lines.length === 0) return;
    const wait = lines.length * LINE_MS + PAUSE_MS;
    const id = window.setTimeout(() => setCycle((value) => value + 1), wait);
    return () => window.clearTimeout(id);
  }, [cycle, lines.length, reduced]);

  return (
    <div ref={rootRef} className="relative">
      {children}
      {reduced || lines.length === 0 ? null : (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-visible">
          {lines.map((line, index) => (
            <span
              key={`${cycle}-${index}-${Math.round(line.width)}`}
              className="snake-rail"
              style={{
                left: line.left,
                top: line.top,
                width: line.width,
              }}
            >
              <span
                className={index % 2 === 0 ? "snake-head snake-head-ltr" : "snake-head snake-head-rtl"}
                style={{ animationDelay: `${index * LINE_MS}ms` }}
              />
            </span>
          ))}
        </span>
      )}
    </div>
  );
}
