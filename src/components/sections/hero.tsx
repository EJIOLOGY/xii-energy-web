"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_CONSTANT_HEADLINE, HERO_SLIDES } from "@/data/hero-slides";

const SLIDE_DURATION_MS = 6500;

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function Hero() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [userInteracted, setUserInteracted] = useState(false);

  const isPaused = userPaused ?? prefersReducedMotion;
  const currentSlide = HERO_SLIDES[activeIndex];

  const selectSlide = (index: number, fromUser = true) => {
    const wrapped = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(wrapped);
    if (fromUser) setUserInteracted(true);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectSlide(idx + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectSlide(idx - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectSlide(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectSlide(HERO_SLIDES.length - 1, true);
    }
  };

  return (
    <section
      aria-label="XII Energy Featured Capabilities"
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[640px] lg:max-h-[960px] bg-abyssal text-white overflow-hidden flex flex-col justify-end lg:justify-between pt-24 sm:pt-28 lg:pt-[92px] lg:pb-8"
    >
      {/* Full-Bleed Industrial Photography */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, #273A42 0%, #183B4B 52%, #14221C 100%)",
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
              }`}
            >
              <Image
                src={slide.imageSrc}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                loading="eager"
                quality={82}
                sizes="100vw"
                className={`object-cover object-top lg:object-center transition-transform duration-[7000ms] ease-out ${
                  isCurrent && !isPaused && !prefersReducedMotion
                    ? "scale-105"
                    : "scale-100"
                }`}
              />
            </div>
          );
        })}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 lg:h-32 bg-linear-to-b from-abyssal/85 via-abyssal/40 to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-abyssal/90 to-transparent z-10 pointer-events-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#0B1410]/60 to-transparent z-10 pointer-events-none"
      />

      {/* Frosted Storyboard Card + Accessible Glider Controls */}
      <div className="relative z-20 lg:my-auto w-full lg:max-w-[1070px] mx-auto lg:px-6 flex flex-col">
        <div className="hero-glider-card min-h-[320px] sm:min-h-[380px] lg:min-h-[360px] flex flex-col justify-between lg:justify-center rounded-t-[26px] lg:rounded-2xl border-t lg:border border-white/25 px-5 pt-7 pb-6 sm:px-14 sm:pt-11 sm:pb-8 lg:px-16 lg:py-12 text-center">
          <div className="my-auto lg:my-0">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-growth-lime mb-3">
              {currentSlide.code} &bull; {currentSlide.domain}
            </p>

            {/* Stable primary page headline */}
            <h1 className="font-heading font-extrabold text-[clamp(2.05rem,5.4vw,3.75rem)] leading-[1.07] tracking-[-0.025em] text-white max-w-[365px] sm:max-w-[640px] lg:max-w-[830px] mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              {HERO_CONSTANT_HEADLINE.lead}{" "}
              <span className="text-growth-lime">
                {HERO_CONSTANT_HEADLINE.highlight}
              </span>
            </h1>

            <p className="mt-3 sm:mt-4 text-[clamp(0.95rem,2vw,1.125rem)] leading-[1.55] lg:leading-[1.6] text-white/95 max-w-[360px] sm:max-w-[620px] lg:max-w-[760px] mx-auto">
              {currentSlide.description}
            </p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-5">
              <Link
                href={currentSlide.ctaHref}
                className="group inline-flex items-center gap-2 text-[15px] sm:text-[16px] lg:text-[17px] font-semibold text-white hover:text-growth-lime transition-colors min-h-11 px-2"
              >
                <ArrowRight
                  className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-[2.5] text-growth-lime transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
                <span>{currentSlide.ctaLabel}</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xs border border-white/35 hover:border-growth-lime text-sm font-semibold text-white hover:text-growth-lime transition-colors min-h-11"
              >
                Submit an Enquiry
              </Link>
            </div>
          </div>

          {userInteracted && (
            <span className="sr-only" aria-live="polite">
              Showing capability {currentSlide.code}: {currentSlide.domain}
            </span>
          )}

          {/* Mobile Controls */}
          <div className="pt-4 lg:hidden flex items-center justify-center gap-3 shrink-0">
            <GliderControls
              activeIndex={activeIndex}
              isPaused={isPaused}
              onSelect={(i) => selectSlide(i, true)}
              onAutoAdvance={() => selectSlide(activeIndex + 1, false)}
              onTogglePause={() => setUserPaused(!isPaused)}
              onKeyDown={handleTabKeyDown}
            />
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden lg:flex mt-5 items-center justify-center gap-3">
          <GliderControls
            activeIndex={activeIndex}
            isPaused={isPaused}
            onSelect={(i) => selectSlide(i, true)}
            onAutoAdvance={() => selectSlide(activeIndex + 1, false)}
            onTogglePause={() => setUserPaused(!isPaused)}
            onKeyDown={handleTabKeyDown}
          />
        </div>
      </div>
    </section>
  );
}

interface GliderControlsProps {
  activeIndex: number;
  isPaused: boolean;
  onSelect: (index: number) => void;
  onAutoAdvance: () => void;
  onTogglePause: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => void;
}

function GliderControls({
  activeIndex,
  isPaused,
  onSelect,
  onAutoAdvance,
  onTogglePause,
  onKeyDown,
}: GliderControlsProps) {
  return (
    <>
      <div
        role="tablist"
        aria-label="Select capability highlight"
        className="flex items-center gap-2 bg-[#0E1814]/85 border border-white/15 px-3.5 py-2.5 rounded-full backdrop-blur-xl"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          const isPast = idx < activeIndex;

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`Slide ${idx + 1}: ${slide.domain}`}
              onClick={() => onSelect(idx)}
              onKeyDown={(e) => onKeyDown(e, idx)}
              className="relative py-2 px-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-growth-lime rounded-full"
            >
              <span className="relative block h-1.5 w-10 sm:w-14 bg-white/25 rounded-full overflow-hidden">
                {isPast && (
                  <span className="absolute inset-0 bg-growth-lime rounded-full" />
                )}
                {isSelected && (
                  <span
                    key={`${slide.id}-${isPaused ? "paused" : "play"}`}
                    onAnimationEnd={() => {
                      if (!isPaused) onAutoAdvance();
                    }}
                    className="absolute inset-0 bg-growth-lime rounded-full origin-left"
                    style={
                      isPaused
                        ? { transform: "scaleX(1)" }
                        : {
                            animation: `xii-hero-progress ${SLIDE_DURATION_MS}ms linear forwards`,
                          }
                    }
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onTogglePause}
        aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
        aria-pressed={isPaused}
        className="min-w-11 min-h-11 rounded-full bg-[#0E1814]/85 border border-white/15 hover:border-growth-lime text-white hover:text-growth-lime flex items-center justify-center backdrop-blur-xl transition-colors cursor-pointer"
      >
        {isPaused ? (
          <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
        ) : (
          <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
