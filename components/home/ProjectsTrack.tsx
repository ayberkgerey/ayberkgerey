"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

const INTERVAL_MS = 4500;
const COPIES = 3;

function wrapIndex(value: number, length: number) {
  return ((value % length) + length) % length;
}

export function ProjectsTrack({
  children,
  previousLabel,
  nextLabel,
  listLabel,
}: {
  children: ReactNode;
  previousLabel: string;
  nextLabel: string;
  listLabel: string;
}) {
  const items = Children.toArray(children);
  const count = items.length;
  const scrollerRef = useRef<HTMLUListElement>(null);
  const indexRef = useRef(count);
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);
  const jumpingRef = useRef(false);
  const wrapTimer = useRef(0);
  const [logical, setLogical] = useState(0);
  const labelId = useId();

  const slideOffset = useCallback((absIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const first = el.children[0] as HTMLElement | undefined;
    const card = el.children[absIndex] as HTMLElement | undefined;
    if (!first || !card) return 0;
    return card.offsetLeft - first.offsetLeft;
  }, []);

  const jumpTo = useCallback(
    (absIndex: number) => {
      const el = scrollerRef.current;
      if (!el || count === 0) return;
      jumpingRef.current = true;
      el.classList.remove("snap-x", "snap-mandatory");
      el.scrollTo({ left: slideOffset(absIndex), behavior: "auto" });
      indexRef.current = absIndex;
      setLogical(wrapIndex(absIndex, count));
      requestAnimationFrame(() => {
        el.classList.add("snap-x", "snap-mandatory");
        jumpingRef.current = false;
      });
    },
    [count, slideOffset],
  );

  const normalize = useCallback(() => {
    if (count === 0) return;
    let abs = indexRef.current;
    if (abs >= count * 2) abs -= count;
    else if (abs < count) abs += count;
    else return;
    jumpTo(abs);
  }, [count, jumpTo]);

  const goTo = useCallback(
    (nextAbs: number, behavior: ScrollBehavior = "smooth") => {
      const el = scrollerRef.current;
      if (!el || count === 0) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      indexRef.current = nextAbs;
      setLogical(wrapIndex(nextAbs, count));
      el.scrollTo({
        left: slideOffset(nextAbs),
        behavior: reduced ? "auto" : behavior,
      });
      window.clearTimeout(wrapTimer.current);
      wrapTimer.current = window.setTimeout(normalize, reduced ? 20 : 520);
    },
    [count, normalize, slideOffset],
  );

  useLayoutEffect(() => {
    if (count === 0) return;
    jumpTo(count);
  }, [count, jumpTo]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || count === 0) return;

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
  }, [count, goTo]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || count === 0) return;

    let frame = 0;
    function syncFromScroll() {
      const scroller = scrollerRef.current;
      if (!scroller || jumpingRef.current) return;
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
      setLogical(wrapIndex(closest, count));
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncFromScroll);
      window.clearTimeout(wrapTimer.current);
      wrapTimer.current = window.setTimeout(() => {
        syncFromScroll();
        normalize();
      }, 140);
    }

    function onScrollEnd() {
      syncFromScroll();
      normalize();
    }

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", onScrollEnd);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(wrapTimer.current);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", onScrollEnd);
    };
  }, [count, normalize]);

  if (count === 0) return null;

  const slides = Array.from({ length: count * COPIES }, (_, abs) => ({
    abs,
    child: items[abs % count],
    clone: abs < count || abs >= count * 2,
  }));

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
        {slides.map((slide) => (
          <li key={slide.abs} className="project-slide snap-start" aria-hidden={slide.clone || undefined}>
            {isValidElement(slide.child)
              ? cloneElement(slide.child as ReactElement<{ key?: string }>)
              : slide.child}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-silver">
          {String(logical + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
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
