"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Tag } from "@/components/ui/Tag";
import type { RecentLearning } from "@/types/content";

const INTERVAL_MS = 4500;

export function LearningsTrack({
  items,
  fromLabel,
  previousLabel,
  nextLabel,
  listLabel,
}: {
  items: readonly RecentLearning[];
  fromLabel: string;
  previousLabel: string;
  nextLabel: string;
  listLabel: string;
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);
  const [active, setActive] = useState(0);
  const labelId = useId();

  const goTo = useCallback(
    (next: number, behavior: ScrollBehavior = "smooth") => {
      const el = scrollerRef.current;
      if (!el || items.length === 0) return;
      const wrapped = ((next % items.length) + items.length) % items.length;
      const first = el.children[0] as HTMLElement | undefined;
      const card = el.children[wrapped] as HTMLElement | undefined;
      if (!first || !card) return;
      indexRef.current = wrapped;
      setActive(wrapped);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: card.offsetLeft - first.offsetLeft,
        behavior: reduced ? "auto" : behavior,
      });
    },
    [items.length],
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 },
    );
    observer.observe(scroller);

    const id = window.setInterval(() => {
      if (motion.matches || pausedRef.current || document.hidden || !inViewRef.current) return;
      goTo(indexRef.current + 1);
    }, INTERVAL_MS);

    return () => {
      window.clearInterval(id);
      observer.disconnect();
    };
  }, [goTo]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        const origin = (scroller.children[0] as HTMLElement | undefined)?.offsetLeft ?? 0;
        const left = scroller.scrollLeft;
        let closest = 0;
        let dist = Infinity;
        Array.from(scroller.children).forEach((child, i) => {
          const d = Math.abs((child as HTMLElement).offsetLeft - origin - left);
          if (d < dist) {
            dist = d;
            closest = i;
          }
        });
        indexRef.current = closest;
        setActive(closest);
      });
    }

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="learnings-track relative mt-10">
      <p id={labelId} className="sr-only">
        {listLabel}
      </p>
      <ul
        ref={scrollerRef}
        aria-labelledby={labelId}
        className="learnings-scroller relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        onPointerEnter={() => {
          pausedRef.current = true;
        }}
        onPointerLeave={() => {
          pausedRef.current = false;
        }}
        onFocusCapture={() => {
          pausedRef.current = true;
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            pausedRef.current = false;
          }
        }}
      >
        {items.map((item, index) => (
          <li key={item.skill} className="learnings-slide snap-start">
            <article className="learn-card flex h-full flex-col p-5 sm:p-6" data-metal={item.metal}>
              <p className="relative z-10 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-[#c5ccd6]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="relative z-10 mt-3">
                <Tag variant="shine">{item.skill}</Tag>
              </h3>
              <p className="relative z-10 mt-4 text-[0.9375rem] leading-7 text-ivory">{item.text}</p>
              <p className="relative z-10 mt-5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-silver">
                {fromLabel}{" "}
                <Link href={`/projects/${item.projectSlug}`} className="link-underline text-[#e8edf3] hover:text-ivory">
                  {item.projectLabel}
                </Link>
              </p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-silver">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button type="button" className="learn-nav" onClick={() => goTo(indexRef.current - 1)} aria-label={previousLabel}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="learn-nav" onClick={() => goTo(indexRef.current + 1)} aria-label={nextLabel}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
