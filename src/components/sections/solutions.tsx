"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { VisualFrame } from "@/components/ui/visual-frame";
import {
  BlueprintVisual,
  inferBlueprintVariant,
} from "@/components/ui/blueprint-visual";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Surface } from "@/components/ui/surface";

export function Solutions() {
  const total = SOLUTION_PILLARS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const isProgrammaticScroll = useRef(false);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToCard = useCallback((index: number, smooth = true) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let targetLeft = 0;
    if (index === 0) {
      targetLeft = 0;
    } else {
      targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    }

    isProgrammaticScroll.current = true;
    if (scrollTimer.current) clearTimeout(scrollTimer.current);

    // Temporarily disable scroll-snap so Chromium doesn't fight smooth scrollTo
    track.style.scrollSnapType = "none";

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth && !reduced ? "smooth" : "auto",
    });

    scrollTimer.current = setTimeout(
      () => {
        track.style.scrollSnapType = "";
        isProgrammaticScroll.current = false;
      },
      smooth ? 520 : 50,
    );
  }, []);

  useEffect(() => {
    const handleResize = () => scrollToCard(activeIndex, false);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, [activeIndex, scrollToCard]);

  // Sync active card while manually scrolling with trackpad/touch
  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current) return;
    const track = trackRef.current;
    if (!track) return;

    if (track.scrollLeft < 40) {
      if (activeIndex !== 0) setActiveIndex(0);
      return;
    }

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - viewportCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  }, [activeIndex]);

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(total - 1, index));
    setActiveIndex(next);
    scrollToCard(next, true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  return (
    <Surface
      treatment="light-ambient-deep"
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative w-full overflow-hidden"
    >
      {/* Clean subtle architectural arcs matching Who We Are */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        preserveAspectRatio="none"
        viewBox="0 0 1672 941"
        fill="none"
      >
        <path
          d="M430 -80C520 120 536 320 641 570"
          stroke="rgba(14,21,26,0.04)"
          strokeWidth="1"
        />
        <path
          d="M520 -90C610 120 630 336 742 585"
          stroke="rgba(14,21,26,0.03)"
          strokeWidth="1"
        />
      </svg>

      {/* Tighter top spacing */}
      <div className="relative z-10 pb-[72px] pt-[72px] sm:pb-16 sm:pt-10 lg:pb-16 lg:pt-12">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="XII Energy solutions carousel"
          onKeyDown={handleKeyDown}
          tabIndex={0}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-xii-green"
        >
          {/* Single Horizontal Scroll Track with snap motion */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="no-scrollbar flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-4 pb-6 pt-2 sm:gap-7 sm:px-8 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:pr-[20vw]"
          >
            {/* Scrollable Left Editorial Intro Column */}
            <div className="w-[80vw] max-w-[300px] shrink-0 snap-start pr-2 lg:w-[290px] lg:max-w-none lg:pr-8 xl:w-[320px]">
              <Eyebrow withRule>Solutions</Eyebrow>
              <h2
                id="solutions-heading"
                className="mt-3.5 font-heading text-[clamp(1.85rem,2.7vw,2.45rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-carbon"
              >
                Integrated engineering &{" "}
                <span className="text-xii-green">energy solutions.</span>
              </h2>
              <p className="mt-3.5 max-w-[30ch] text-[14.5px] leading-[1.6] text-carbon/75">
                Seven specialized pillars across power, downstream supply, EPC,
                offshore, logistics, inspection, and fabrication.
              </p>

              <Link
                href="/solutions"
                className="group mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-xii-green px-5 py-2 text-[13.5px] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
              >
                <span>View All Solutions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* 7 Solution Pillar Cards */}
            {SOLUTION_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;

              return (
                <article
                  key={pillar.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (!isActive) goTo(idx);
                  }}
                  className={`group relative isolate flex shrink-0 snap-center flex-col overflow-hidden rounded-2xl border-0 bg-transparent text-white outline-none ring-1 ring-black/[0.06] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none ${
                    isActive
                      ? "h-[430px] w-[calc(100vw-48px)] max-w-[385px] shadow-[0_12px_32px_rgba(9,19,14,0.10)] sm:h-[460px]"
                      : "h-[340px] w-[68vw] max-w-[270px] cursor-pointer opacity-95 shadow-[0_8px_24px_rgba(9,19,14,0.07)] hover:opacity-100 sm:h-[360px]"
                  }`}
                >
                  {/* Top Media Area — 60% of card height */}
                  <div className="relative h-[60%] w-full shrink-0 overflow-hidden bg-transparent">
                    {pillar.image ? (
                      <VisualFrame
                        image={pillar.image}
                        fallbackGradient={pillar.fallbackGradient}
                        sizes={
                          isActive
                            ? "(max-width: 640px) 80vw, 385px"
                            : "(max-width: 640px) 68vw, 270px"
                        }
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <BlueprintVisual
                        domain={pillar.gradientDomain}
                        numeral={pillar.index}
                        variant={inferBlueprintVariant(pillar.slug)}
                        className="h-full w-full"
                      />
                    )}
                    {/* Subtle top scrim to soften bright sky edges against the light section */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/[0.04] to-transparent"
                    />
                  </div>

                  {/* Card Content — 40% of card height, uniform forest fill lives only here */}
                  <div
                    className={`flex h-[40%] flex-1 flex-col justify-between bg-forest ${
                      isActive ? "p-5 sm:p-6" : "p-4 sm:p-5"
                    }`}
                  >
                    <div>
                      <p
                        className={`font-telemetry font-semibold uppercase tracking-[0.12em] ${
                          isActive
                            ? "text-[11px] text-white/80"
                            : "text-[10px] text-white/75"
                        }`}
                      >
                        {pillar.index} · {pillar.gradientDomain}
                      </p>

                      <h3
                        className={`mt-1.5 font-heading font-bold leading-[1.2] tracking-[-0.015em] text-white ${
                          isActive
                            ? "text-[19px] sm:text-[20px]"
                            : "text-[15px] sm:text-[16px]"
                        }`}
                      >
                        {isActive ? (
                          <Link
                            href={pillar.href}
                            className="focus:outline-none"
                          >
                            {pillar.title}
                          </Link>
                        ) : (
                          pillar.title
                        )}
                      </h3>
                    </div>

                    <div className="pt-2">
                      {isActive ? (
                        <Link
                          href={pillar.href}
                          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white transition-colors hover:text-light-steel"
                        >
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                          <span>Explore solution</span>
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-white/90 transition-colors group-hover:text-white">
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Explore solution</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Centered Bottom Controls — Chevron-style fixed slots & solid/outlined contrast */}
        <div className="mt-6 flex items-center justify-center gap-6 px-4 sm:gap-8">
          <button
            type="button"
            aria-label="Previous solution"
            disabled={activeIndex === 0}
            onClick={() => goTo(activeIndex - 1)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-carbon text-white transition-all duration-200 hover:bg-forest disabled:cursor-not-allowed ${
              activeIndex === 0
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Select a solution to show"
            className="flex items-center gap-2"
          >
            {SOLUTION_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.slug}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to ${pillar.title}`}
                onClick={() => goTo(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-7 bg-carbon"
                    : "w-1.5 bg-carbon/20 hover:bg-forest/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next solution"
            disabled={activeIndex === total - 1}
            onClick={() => goTo(activeIndex + 1)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-carbon/80 bg-transparent text-carbon transition-all duration-200 hover:border-forest hover:bg-forest hover:text-white disabled:cursor-not-allowed ${
              activeIndex === total - 1
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }`}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Surface>
  );
}
