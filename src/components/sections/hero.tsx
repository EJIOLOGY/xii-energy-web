"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/hero-slides";

const SLIDE_DURATION = 6500; // ms per slide

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
    setProgress(0);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const tickMs = 50;
    const step = (tickMs / SLIDE_DURATION) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => Math.min(prev + step, 100));
    }, tickMs);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (progress >= 100) {
      nextSlide();
    }
  }, [progress, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured XII Energy Capabilities"
      className="relative w-full h-[100svh] min-h-[580px] lg:min-h-[640px] lg:max-h-[960px] bg-[#14221C] text-white overflow-hidden flex flex-col justify-end lg:justify-between lg:pt-[92px] lg:pb-8"
    >
      {/* INDUSTRIAL PHOTOGRAPHY LAYER (Full-bleed 100svh across mobile & desktop) */}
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
                isCurrent
                  ? "opacity-100 z-0"
                  : "opacity-0 -z-10 pointer-events-none"
              }`}
            >
              <Image
                src={slide.imageSrc}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                quality={90}
                sizes="100vw"
                className={`object-cover object-top lg:object-center transition-transform duration-[7000ms] ease-out ${
                  isCurrent && !isPaused ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Top Header Legibility Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 lg:h-32 bg-linear-to-b from-[#14221C]/85 via-[#14221C]/40 to-transparent z-10 pointer-events-none"
        />

        {/* Smooth Bottom Blend into Section Base */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#14221C]/90 to-transparent z-10 pointer-events-none"
        />
      </div>

      {/* Desktop Bottom Grounding Vignette */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#0B1410]/60 to-transparent z-10 pointer-events-none"
      />

      {/* GLOSSY STORYBOARD CARD + GLIDER CONTROLS */}
      <div className="relative z-20 lg:my-auto w-full lg:max-w-[1070px] mx-auto lg:px-6 flex flex-col">
        <div className="hero-glider-card h-[375px] sm:h-[405px] lg:h-auto lg:min-h-[360px] flex flex-col justify-between lg:justify-center rounded-t-[26px] lg:rounded-2xl border-t lg:border border-white/25 px-7 pt-10 pb-7 sm:px-14 sm:pt-12 sm:pb-9 lg:px-16 lg:py-13 text-center transition-all duration-500">
          {/* Copy Block (Vertically centered inside fixed-height mobile card) */}
          <div className="my-auto lg:my-0">
            <h1 className="font-heading font-extrabold text-[clamp(2.05rem,5.6vw,3.85rem)] leading-[1.07] tracking-[-0.025em] text-white max-w-[365px] sm:max-w-[640px] lg:max-w-[830px] mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              {currentSlide.headline}{" "}
              <span className="text-[#B9D56A] inline">
                {currentSlide.highlight}
              </span>
            </h1>

            <p className="mt-3.5 sm:mt-4 lg:mt-5 text-[clamp(0.92rem,2.1vw,1.125rem)] leading-[1.52] lg:leading-[1.6] text-white/95 max-w-[360px] sm:max-w-[580px] lg:max-w-[740px] mx-auto">
              {currentSlide.description}
            </p>

            <div className="mt-5 sm:mt-6 lg:mt-8">
              <Link
                href={currentSlide.ctaHref}
                className="group inline-flex items-center gap-2 text-[15px] sm:text-[16px] lg:text-[17px] font-semibold text-white hover:text-[#B9D56A] transition-colors"
              >
                <ArrowRight className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-[2.5] text-[#B9D56A] transition-transform duration-200 group-hover:translate-x-1" />
                <span>{currentSlide.ctaLabel}</span>
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Controls Anchored at Bottom of Fixed-Height Overlay */}
          <div className="pt-4 lg:hidden flex items-center justify-center gap-3 shrink-0">
            <GliderControls
              activeIndex={activeIndex}
              progress={progress}
              isPaused={isPaused}
              onSelect={goToSlide}
              onTogglePause={() => setIsPaused((prev) => !prev)}
            />
          </div>
        </div>

        {/* Desktop Controls Floating Beneath Card */}
        <div className="hidden lg:flex mt-5 items-center justify-center gap-3">
          <GliderControls
            activeIndex={activeIndex}
            progress={progress}
            isPaused={isPaused}
            onSelect={goToSlide}
            onTogglePause={() => setIsPaused((prev) => !prev)}
          />
        </div>
      </div>
    </section>
  );
}

interface GliderControlsProps {
  activeIndex: number;
  progress: number;
  isPaused: boolean;
  onSelect: (index: number) => void;
  onTogglePause: () => void;
}

function GliderControls({
  activeIndex,
  progress,
  isPaused,
  onSelect,
  onTogglePause,
}: GliderControlsProps) {
  return (
    <>
      <div
        role="tablist"
        aria-label="Hero slide selector"
        className="flex items-center gap-2 bg-[#0E1814]/80 border border-white/15 px-3.5 py-2 rounded-full backdrop-blur-xl"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          const isPast = idx < activeIndex;
          const fillWidth = isSelected
            ? `${progress}%`
            : isPast
              ? "100%"
              : "0%";

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`Slide ${idx + 1}: ${slide.domain}`}
              onClick={() => onSelect(idx)}
              className="relative h-1.5 w-10 sm:w-14 bg-white/25 rounded-full overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9D56A]"
            >
              <span
                className="absolute inset-y-0 left-0 bg-[#B9D56A] rounded-full transition-[width] duration-75 ease-linear"
                style={{ width: fillWidth }}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onTogglePause}
        aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
        className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-[#0E1814]/80 border border-white/15 hover:border-[#B9D56A] text-white hover:text-[#B9D56A] flex items-center justify-center backdrop-blur-xl transition-colors cursor-pointer"
      >
        {isPaused ? (
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        ) : (
          <Pause className="w-3.5 h-3.5 fill-current" />
        )}
      </button>
    </>
  );
}
