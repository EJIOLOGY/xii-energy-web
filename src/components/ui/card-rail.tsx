"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CardRailProps {
  label: string;
  tone?: "light" | "dark";
  itemClassName?: string;
  children: React.ReactNode;
}

export function CardRail({
  label,
  tone = "light",
  itemClassName = "w-[86%] sm:w-[62%] lg:w-[40%]",
  children,
}: CardRailProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const items = React.Children.toArray(children);
  const total = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(total > 1);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(maxScroll - track.scrollLeft > 4);

    const childrenEls = Array.from(track.children) as HTMLElement[];
    if (childrenEls.length === 0) return;

    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < childrenEls.length; i++) {
      const diff = Math.abs(childrenEls[i].offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    syncScrollState();
    const track = trackRef.current;
    if (!track) return;

    const ro = new ResizeObserver(() => syncScrollState());
    ro.observe(track);
    return () => ro.disconnect();
  }, [syncScrollState, total]);

  const scrollStep = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstChild = track.firstElementChild as HTMLElement | null;
    const step = firstChild
      ? firstChild.offsetWidth + 20
      : Math.max(280, track.clientWidth * 0.75);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * step,
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (canPrev) scrollStep(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (canNext) scrollStep(1);
    }
  };

  const isDark = tone === "dark";
  const btnClasses = isDark
    ? "surface-glass-dark text-white hover:border-growth-lime hover:text-growth-lime disabled:opacity-35 disabled:hover:border-white/20 disabled:hover:text-white"
    : "surface-glass-light text-carbon hover:border-xii-green hover:text-xii-green disabled:opacity-35 disabled:hover:border-light-steel disabled:hover:text-carbon";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p
          aria-live="polite"
          className={`font-mono text-xs font-semibold tracking-[0.14em] tabular-nums ${
            isDark ? "text-growth-lime" : "text-xii-green"
          }`}
        >
          {activeIndex + 1} / {total}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => scrollStep(-1)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xs border transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-ambient)] disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none motion-reduce:transition-none ${btnClasses}`}
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => scrollStep(1)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xs border transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-ambient)] disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none motion-reduce:transition-none ${btnClasses}`}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={syncScrollState}
        onKeyDown={handleKeyDown}
        aria-label={`${label} items`}
        className="flex gap-5 overflow-x-auto rounded-xs pb-3 scroll-smooth snap-x snap-mandatory no-scrollbar focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={`snap-start shrink-0 flex [&>*]:w-full ${itemClassName}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
