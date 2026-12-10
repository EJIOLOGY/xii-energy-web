"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface SolutionCard {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const SOLUTIONS: SolutionCard[] = [
  {
    number: "01",
    title: "POWER GENERATION & DISTRIBUTION",
    description:
      "Turnkey power plants, mini-grids, substations, and high-voltage transmission and underground distribution infrastructure engineered from concept to commissioning.",
    imageSrc: "/images/solutions/power-generation.jpg",
    imageAlt: "High-voltage power substation and industrial transmission lines",
    href: "/solutions/power-generation-distribution",
  },
  {
    number: "02",
    title: "PETROLEUM PRODUCTS SUPPLY",
    description:
      "Commercial bulk supply and depot distribution of PMS, AGO, DPK, and LPFO alongside mono- and multi-grade industrial diesel lubricants.",
    imageSrc: "/images/solutions/petroleum-supply.jpg",
    imageAlt: "Bulk petroleum storage tanks and fuel terminal logistics",
    href: "/solutions/petroleum-products-supply",
  },
  {
    number: "03",
    title: "ENGINEERING, PROCUREMENT & CONSTRUCTION",
    description:
      "Multidisciplinary engineering design, inland and international OEM procurement, civil construction, and turnkey facility commissioning.",
    imageSrc: "/images/solutions/epc.jpg",
    imageAlt: "Engineers reviewing structural and process facility blueprints",
    href: "/solutions/epc-services",
  },
  {
    number: "04",
    title: "OFFSHORE ENGINEERING",
    description:
      "Multi-discipline offshore engineering spanning pipeline systems, instrumentation and metering, process, mechanical, structural, and electrical execution.",
    imageSrc: "/images/solutions/offshore-engineering.jpg",
    imageAlt: "Offshore production platform and subsea pipeline infrastructure",
    href: "/solutions/offshore-engineering",
  },
  {
    number: "05",
    title: "MARINE & LOGISTICS",
    description:
      "Offshore marine support operations, commercial petroleum haulage, supply-base logistics management, and heavy equipment transport across Nigeria.",
    imageSrc: "/images/solutions/marine-logistics.jpg",
    imageAlt:
      "Marine support vessel and coastal supply-base logistics operations",
    href: "/solutions/marine-logistics",
  },
  {
    number: "06",
    title: "INSPECTION & INTEGRITY SERVICES",
    description:
      "Statutory asset inspection and advanced NDT—including DPI, MPI, ultrasonic thickness measurement, pressure testing, and rope access diagnostics.",
    imageSrc: "/images/solutions/inspection-integrity.jpg",
    imageAlt:
      "Certified inspector conducting pressure and structural integrity testing",
    href: "/solutions/inspection-integrity",
  },
  {
    number: "07",
    title: "FABRICATION & INDUSTRIAL MANUFACTURING",
    description:
      "Custom steel fabrication, machining, welding, coating, and modular containerized units in structural S355 and 316L stainless steel with full traceability.",
    imageSrc: "/images/solutions/fabrication-manufacturing.jpg",
    imageAlt: "Precision industrial steel fabrication and structural welding",
    href: "/solutions/fabrication-industrial-manufacturing",
  },
];

// Overlapping choreography timings
const TRACK_GLIDE_MS = 520;
const TRACK_EASE = "cubic-bezier(0.25, 1, 0.5, 1)";
const FOCUS_OVERLAP_DELAY_MS = 150;
const FOCUS_RISE_MS = 420;
const RECEDE_MS = 340;
const DEPTH_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function Solutions() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [trackWidth, setTrackWidth] = useState(1280);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const didDrag = useRef(false);

  useEffect(() => {
    const updateWidth = () => {
      if (trackRef.current) {
        setTrackWidth(trackRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const isMobile = trackWidth < 640;
  const isTablet = trackWidth >= 640 && trackWidth < 1024;
  const slideWidth = isMobile
    ? Math.min(trackWidth * 0.84, 335)
    : isTablet
      ? 320
      : 335;

  const slideGap = isMobile ? 4 : -14;
  const stepSize = slideWidth + slideGap;

  const focalAnchor =
    trackWidth >= 1024
      ? trackWidth * 0.38 - slideWidth / 2
      : (trackWidth - slideWidth) / 2;

  const baseTranslateX = focalAnchor - activeIndex * stepSize;
  const currentTranslateX = baseTranslateX + dragOffset;

  const goToSlide = useCallback((index: number) => {
    const total = SOLUTIONS.length;
    const wrapped = ((index % total) + total) % total;
    setActiveIndex(wrapped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    setIsDragging(true);
    didDrag.current = false;
    dragStartX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 6) didDrag.current = true;
    setDragOffset(delta);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);

    const threshold = slideWidth * 0.18;
    if (dragOffset < -threshold) {
      goToSlide(activeIndex + 1);
    } else if (dragOffset > threshold) {
      goToSlide(activeIndex - 1);
    }
    setDragOffset(0);
  };

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="w-full bg-[#F7F9F7] text-[#20282D] py-16 sm:py-20 lg:py-24 border-t border-[#E5E9EB] overflow-hidden"
    >
      {/* =========================================================
          PART 1: CHEVRON-INSPIRED CENTERED EDITORIAL INTRO
         ========================================================= */}
      <div className="max-w-[820px] mx-auto px-6 text-center">
        <p className="font-heading text-sm sm:text-[15px] font-bold tracking-[0.04em] text-[#13753C] mb-3.5 sm:mb-4">
          What we do
        </p>

        <h2
          id="solutions-heading"
          className="font-heading font-extrabold text-[clamp(2.25rem,5vw,4.15rem)] leading-[1.06] tracking-[-0.03em] text-[#14221C]"
        >
          Energy infrastructure built for progress
        </h2>

        <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#20282D]/85 max-w-[660px] mx-auto">
          Delivering EPC, Offshore Engineering, Power Infrastructure, Marine
          &amp; Logistics, Inspection, Fabrication, and Petroleum Supply across
          Nigeria, Africa and the Globe.
        </p>

        <div className="mt-7 sm:mt-8">
          <Link
            href="/solutions"
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl border-[1.5px] border-[#13753C] bg-white text-[15px] font-bold text-[#14221C] hover:bg-[#13753C] hover:text-white transition-all duration-200 shadow-[0_2px_10px_rgba(20,34,28,0.04)]"
          >
            <ArrowRight className="w-4 h-4 stroke-[2.5] text-[#13753C] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            <span>See our solutions</span>
          </Link>
        </div>
      </div>

      {/* =========================================================
          PART 2: OVERLAPPING SPLIDE SLIDER (GLIDE LEADS -> RISE MID-GLIDE)
         ========================================================= */}
      <div className="mt-8 sm:mt-10 lg:mt-12 w-full">
        <div
          ref={trackRef}
          aria-live="polite"
          aria-atomic="true"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-roledescription="carousel"
          aria-label="XII Energy seven core solutions"
          className="relative w-full overflow-hidden py-8 select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div
            role="presentation"
            style={{
              transform: `translate3d(${currentTranslateX}px, 0, 0)`,
              transition: isDragging
                ? "none"
                : `transform ${TRACK_GLIDE_MS}ms ${TRACK_EASE}`,
              gap: `${slideGap}px`,
            }}
            className="flex items-center will-change-transform"
          >
            {SOLUTIONS.map((card, idx) => {
              const distance = Math.abs(idx - activeIndex);
              const isActive = distance === 0;
              const isPrev = idx === activeIndex - 1;
              const isNext = idx === activeIndex + 1;
              const isNeighbor = isPrev || isNext;

              const scaleValue = isActive ? 1 : isNeighbor ? 0.84 : 0.78;
              const zIndexValue = isActive ? 30 : isNeighbor ? 20 : 10;

              const activeDelay = isActive ? FOCUS_OVERLAP_DELAY_MS : 0;
              const activeDuration = isActive ? FOCUS_RISE_MS : RECEDE_MS;

              return (
                <div
                  key={card.number}
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${SOLUTIONS.length}`}
                  onClick={() => {
                    if (!didDrag.current && !isActive) {
                      goToSlide(idx);
                    }
                  }}
                  style={{
                    width: `${slideWidth}px`,
                    zIndex: zIndexValue,
                    transform: `scale(${scaleValue})`,
                    transition: isDragging
                      ? "none"
                      : `transform ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms, z-index 0ms linear ${activeDelay}ms`,
                  }}
                  className={`splide__slide relative shrink-0 transform-gpu will-change-transform ${
                    isActive ? "is-active" : ""
                  } ${isPrev ? "is-prev" : ""} ${isNext ? "is-next" : ""} ${
                    isActive ? "" : "cursor-pointer"
                  }`}
                >
                  <article
                    style={{
                      transition: `box-shadow ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                    }}
                    className={`inner-slide-wrapper group relative flex flex-col rounded-xl overflow-hidden bg-white ${
                      isActive
                        ? "shadow-[0_26px_54px_rgba(20,34,28,0.24)] ring-1 ring-[#78A94C]/45"
                        : "shadow-[0_8px_22px_rgba(20,34,28,0.08)] ring-1 ring-[#E5E9EB]"
                    }`}
                  >
                    {/* .opacity-cover */}
                    <div
                      aria-hidden="true"
                      style={{
                        transition: `opacity ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                      }}
                      className={`opacity-cover pointer-events-none absolute inset-0 z-20 bg-[#F7F9F7]/30 ${
                        isActive ? "opacity-0" : "opacity-100"
                      }`}
                    />

                    {/* .image-container */}
                    <div className="image-container relative w-full h-[175px] sm:h-[180px] shrink-0 bg-[#183B4B] overflow-hidden">
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 84vw, 335px"
                        className="object-cover object-center text-transparent transform-gpu transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Top-Left Number Pill Badge */}
                      <span
                        style={{
                          transition: `background-color ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms, color ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                        }}
                        className={`absolute top-3.5 left-3.5 z-10 inline-flex items-center justify-center px-3 py-0.5 rounded-full font-mono text-[11px] font-bold tracking-[0.06em] shadow-[0_2px_8px_rgba(0,0,0,0.12)] ${
                          isActive
                            ? "bg-[#B9D56A] text-[#14221C]"
                            : "bg-white text-[#13753C]"
                        }`}
                      >
                        {card.number}
                      </span>
                    </div>

                    {/* .content-container */}
                    <div className="content-container relative flex-1 min-h-[212px] flex flex-col justify-between items-start text-left bg-white p-6">
                      {/* Active Dark Ocean Background Crossfade */}
                      <div
                        aria-hidden="true"
                        style={{
                          transition: `opacity ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                        }}
                        className={`pointer-events-none absolute inset-0 bg-linear-to-b from-[#183B4B] to-[#14221C] ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <div className="relative z-10">
                        <h3
                          style={{
                            transition: `color ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                          }}
                          className={`font-heading font-bold text-[15.5px] sm:text-[16px] leading-[1.3] tracking-[0.015em] uppercase ${
                            isActive ? "text-white" : "text-[#14221C]"
                          }`}
                        >
                          {card.title}
                        </h3>

                        <p
                          style={{
                            transition: `color ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                          }}
                          className={`mt-2.5 text-[13.5px] leading-[1.58] ${
                            isActive ? "text-[#E5E9EB]/90" : "text-[#5B666D]"
                          }`}
                        >
                          {card.description}
                        </p>
                      </div>

                      {/* Chevron CTA Link */}
                      <div
                        style={{
                          transition: `opacity ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms, transform ${activeDuration}ms ${DEPTH_EASE} ${activeDelay}ms`,
                        }}
                        className={`relative z-10 mt-4 pt-1 ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2 pointer-events-none"
                        }`}
                      >
                        <Link
                          href={card.href}
                          tabIndex={isActive ? 0 : -1}
                          className="inline-flex items-center gap-2 text-[13.5px] font-bold text-white hover:text-[#B9D56A] transition-colors"
                        >
                          <ArrowRight className="w-4 h-4 stroke-[2.5] text-[#B9D56A] transition-transform duration-200 group-hover:translate-x-1" />
                          <span>Explore solution</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            CENTERED CHEVRON CAROUSEL CONTROLS: [←]  • • ▬ • •  [→]
           ========================================================= */}
        <div className="mt-2 sm:mt-3 flex items-center justify-center gap-5 sm:gap-6 px-6">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Previous solution"
            className="w-10 h-10 rounded-full border-[1.5px] border-[#14221C] bg-transparent text-[#14221C] flex items-center justify-center transition-colors duration-200 hover:bg-[#14221C] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2]" />
          </button>

          <div
            role="tablist"
            aria-label="Solution slide indicators"
            className="flex items-center gap-2.5"
          >
            {SOLUTIONS.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${idx + 1}: ${slide.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "w-6 bg-[#14221C]"
                      : "w-2 bg-[#B8BEC2] hover:bg-[#68737A]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Next solution"
            className="w-10 h-10 rounded-full border-[1.5px] border-[#14221C] bg-transparent text-[#14221C] flex items-center justify-center transition-colors duration-200 hover:bg-[#14221C] hover:text-white cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </div>
    </section>
  );
}
