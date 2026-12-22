"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

/* -------------------------------------------------------------------------- */
/*  Autoplay config                                                            */
/* -------------------------------------------------------------------------- */

const OE_AUTOPLAY_MS = 3000; // OWNER: tune if 3s is too short to read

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

function subscribeClientRender() {
  return () => {};
}

function getClientRenderSnapshot() {
  return true;
}

function getServerRenderSnapshot() {
  return false;
}

/* -------------------------------------------------------------------------- */
/*  Content                                                                    */
/* -------------------------------------------------------------------------- */

interface Stage {
  id: string;
  word: string;
  body: string;
  tags: string[];
  href: string;
  cta: string;
}

const STAGES: Stage[] = [
  {
    id: "plan",
    word: "Plan",
    // SOURCE-REF: https://www.ten.com/offering/project-management-consultancy
    body: "Work begins with scoping technical needs, sequencing dependencies, and setting clear interfaces between disciplines. Early alignment helps keep schedules realistic and decisions documented before execution starts.",
    tags: ["Requirements", "Technical planning", "Coordination"],
    href: "/solutions/epc-services",
    cta: "Explore EPC services",
  },
  {
    id: "source",
    word: "Source",
    // SOURCE-REF: https://www.petrofac.com/who-we-are/what-we-do/
    body: "Sourcing covers international and inland supply channels, comparing vendor options against specification and lead time. Coordinated procurement helps align equipment arrival with workfront readiness.",
    tags: [
      "International sourcing",
      "Inland sourcing",
      "Procurement coordination",
    ],
    href: "/solutions/epc-services",
    cta: "Explore procurement",
  },
  {
    id: "build",
    word: "Build",
    // SOURCE-REF: https://www.ten.com/en/from-concept-to-delivery/construction-management
    body: "Execution covers engineering, procurement and construction liaison, workshop fabrication, and site supervision. Teams coordinate sequencing and craft interfaces so work progresses cleanly against project specifications.",
    tags: ["EPC liaison", "Fabrication", "Manufacturing"],
    href: "/solutions/fabrication-industrial-manufacturing",
    cta: "Explore fabrication",
  },
  {
    id: "inspect",
    word: "Inspect",
    // SOURCE-REF: https://www.ten.com/en/about/qhses
    body: "Verification covers structured checks, examination records, and material traceability compiled alongside active work. Documentation is maintained in step with client specification rather than assembled only at close-out.",
    tags: ["Inspection reports", "Material traceability", "Documentation"],
    href: "/solutions/inspection-integrity",
    cta: "Explore inspection & integrity",
  },
  {
    id: "deliver",
    word: "Deliver",
    // SOURCE-REF: https://www.petrofac.com/services/project-execution/construction/
    body: "Handover covers close-out checks, outstanding-item review, and organised records transferred to the client team. Scope is reviewed against agreed requirements with safety and service quality kept central.",
    tags: ["Project realisation", "Service quality", "Client requirements"],
    href: "/solutions/petroleum-products-supply",
    cta: "Explore petroleum supply",
  },
];

const LAST = STAGES.length - 1;

/** Node position along the route, as a percentage: 10, 30, 50, 70, 90. */
const nodePercent = (index: number) => 10 + index * 20;

const EASE = "ease-[var(--ease-hydraulic)]";

const WORD_GRADIENT: CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, #ffffff 0%, #ffffff 52%, rgba(223,228,232,0.5) 100%)",
};

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function OperationalExcellence() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchHeld, setTouchHeld] = useState(false);
  // Leave every stage available in the server-rendered markup for no-JavaScript use.
  const hasMounted = useSyncExternalStore(
    subscribeClientRender,
    getClientRenderSnapshot,
    getServerRenderSnapshot,
  );

  // Observe whether at least 50% of the section is in view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) =>
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Pause autoplay when tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isRunning =
    !prefersReducedMotion &&
    !userPaused &&
    inView &&
    tabVisible &&
    !hovered &&
    !focused &&
    !touchHeld;

  const isPausedByUser = userPaused || prefersReducedMotion;

  const selectManually = (index: number) => {
    setActive((index + STAGES.length) % STAGES.length);
    setUserPaused(true);
  };

  const advanceAuto = () => {
    setActive((prev) => (prev + 1) % STAGES.length);
  };

  const handleRouteKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectManually(index + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectManually(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectManually(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectManually(LAST);
    }
  };

  const next = STAGES[(active + 1) % STAGES.length];

  const containerPad =
    "mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24";

  return (
    <section
      ref={sectionRef}
      id="operational-excellence"
      aria-labelledby="opex-heading"
      className="relative w-full"
    >
      {/* Vertical column lines, 96px rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(181,187,195,0.035) 1px, transparent 1px)",
          backgroundSize: "96px 100%",
        }}
      />

      {/* Glow that travels along the route */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-[96px] z-0 h-[420px] lg:top-[110px] lg:h-[600px] ${containerPad}`}
      >
        <div className="relative h-full">
          <div
            className={`absolute top-0 h-full w-[640px] -translate-x-1/2 blur-[30px] transition-[left] duration-[900ms] ${EASE} motion-reduce:transition-none lg:w-[1100px]`}
            style={{
              left: `${nodePercent(active)}%`,
              background:
                "radial-gradient(closest-side, rgba(150,214,69,0.2) 0%, rgba(13,122,56,0.14) 45%, transparent 100%)",
            }}
          />
        </div>
      </div>

      <div
        className={`relative z-10 pb-10 pt-12 sm:pt-14 lg:pb-10 lg:pt-16 ${containerPad}`}
      >
        {/* Header + WCAG 2.2.2 Play/Pause control */}
        <Reveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,960fr)_minmax(0,696fr)] lg:items-end lg:gap-12">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 lg:gap-3.5">
                  <span
                    aria-hidden="true"
                    className="block h-[1.5px] w-7 bg-growth-lime lg:w-9"
                  />
                  <p className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-growth-lime lg:text-xs lg:tracking-[0.2em]">
                    Operational Excellence
                  </p>
                </div>

                {!prefersReducedMotion && (
                  <button
                    type="button"
                    aria-pressed={isPausedByUser}
                    aria-label={
                      isPausedByUser
                        ? "Play stage rotation"
                        : "Pause stage rotation"
                    }
                    onClick={() => setUserPaused((p) => !p)}
                    className="m-press-pill inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-abyssal/60 text-white transition-colors hover:border-growth-lime hover:text-growth-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-growth-lime"
                  >
                    {isPausedByUser ? (
                      <Play
                        className="h-4 w-4 fill-current ml-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Pause
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )}
              </div>

              <h2
                id="opex-heading"
                className="mt-3.5 font-heading text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-4xl lg:mt-4 lg:text-[clamp(2.1rem,2.75vw,3rem)]"
              >
                Excellence is built into every stage of delivery.
              </h2>
            </div>
            <p className="max-w-[696px] text-[15px] leading-[1.55] text-light-steel/90 lg:text-[16px] lg:leading-[1.6]">
              XII Energy approaches project execution through coordinated
              planning, responsible operations, quality-focused processes and
              strategic technical relationships. Every stage is considered in
              relation to the requirements of the project and the expectations
              of the client.
            </p>
          </div>
        </Reveal>

        {/* Interactive Stage Area (pauses autoplay on hover, focus, or touch) */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
          onPointerDown={() => setTouchHeld(true)}
          onPointerUp={() => setTouchHeld(false)}
          onPointerCancel={() => setTouchHeld(false)}
        >
          {/* Rolling stage word */}
          <Reveal delayMs={60}>
            <div className="mt-7 [--w:18vw] lg:mt-10 lg:[--w:min(13.5vw,14rem)]">
              <div className="relative h-[calc(var(--w)*1.06+24px)] overflow-hidden lg:h-[calc(var(--w)*1.04+4px)]">
                <p
                  aria-hidden="true"
                  className="absolute left-0 top-0 font-mono text-xs tracking-[0.16em] text-growth-lime lg:top-[calc(var(--w)*0.04)] lg:text-sm"
                >
                  {String(active + 1).padStart(2, "0")} / 0{STAGES.length}
                </p>
                {STAGES.map((stage, index) => {
                  const offset =
                    index === active ? "0%" : index < active ? "-105%" : "105%";
                  return (
                    <div
                      key={stage.id}
                      aria-hidden="true"
                      className={`absolute left-0 top-0 w-full transition-[transform,opacity] duration-[800ms] ${EASE} motion-reduce:transition-none ${
                        index === active ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ transform: `translateY(${offset})` }}
                    >
                      <div
                        className="-ml-[0.042em] whitespace-nowrap bg-clip-text pt-[calc(var(--w)*0.06+22px)] font-heading text-[length:var(--w)] font-extrabold leading-none tracking-[-0.065em] text-transparent lg:pt-[calc(var(--w)*0.06)]"
                        style={WORD_GRADIENT}
                      >
                        {stage.word}
                      </div>
                    </div>
                  );
                })}
                <h3 className="sr-only">
                  Stage {active + 1} of {STAGES.length}: {STAGES[active].word}
                </h3>
              </div>

              {/* 2px Growth Lime Autoplay Progress Bar */}
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-full max-w-[320px] overflow-hidden bg-white/15"
              >
                {!prefersReducedMotion && (
                  <div
                    key={`${active}-${userPaused ? "paused" : "auto"}`}
                    onAnimationEnd={() => {
                      if (isRunning) advanceAuto();
                    }}
                    className="h-full w-full origin-left bg-growth-lime"
                    style={
                      userPaused
                        ? { transform: "scaleX(1)" }
                        : {
                            animation: `xii-hero-progress ${OE_AUTOPLAY_MS}ms linear forwards`,
                            animationPlayState: isRunning
                              ? "running"
                              : "paused",
                          }
                    }
                  />
                )}
              </div>
            </div>
          </Reveal>

          {/* Description + controls (shared grid cell reserves tallest stage height) */}
          <Reveal delayMs={120}>
            <div className="mt-5 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-[minmax(0,660px)_auto] lg:justify-between lg:gap-10">
              <div className="grid">
                {STAGES.map((stage, index) => {
                  const isActive = !hasMounted || index === active;
                  return (
                    <div
                      key={stage.id}
                      aria-hidden={!isActive}
                      className={
                        hasMounted
                          ? `col-start-1 row-start-1 flex flex-col transition-[opacity,transform,visibility] delay-100 duration-500 ${EASE} motion-reduce:transition-none ${
                              isActive
                                ? "visible translate-y-0 opacity-100"
                                : "invisible translate-y-4 opacity-0"
                            }`
                          : "flex flex-col"
                      }
                    >
                      <p className="max-w-[620px] text-[15.5px] leading-[1.55] text-white lg:text-[17.5px]">
                        {stage.body}
                      </p>
                      <ul
                        className="mt-3.5 flex flex-wrap gap-2"
                        aria-label={`${stage.word} focus areas`}
                      >
                        {stage.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/[0.22] px-3 py-1 font-mono text-xs tracking-[0.06em] text-light-steel"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={stage.href}
                        tabIndex={isActive ? 0 : -1}
                        className="group/link m-press-pill mt-1.5 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-growth-lime transition-colors hover:text-white"
                      >
                        <span>{stage.cta}</span>
                        <ArrowRight
                          className="m-pill-arrow h-4 w-4 stroke-[2.25] transition-transform duration-150 group-hover/link:translate-x-1 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 lg:mt-1 lg:self-start">
                <button
                  type="button"
                  aria-label="Previous stage"
                  onClick={() => selectManually(active - 1)}
                  className="m-press-pill flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-transparent text-white transition-colors hover:border-growth-lime"
                >
                  <ArrowLeft
                    className="h-4.5 w-4.5 stroke-[2.25]"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => selectManually(active + 1)}
                  className="m-press-pill inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-growth-lime px-6 text-[15px] font-semibold text-abyssal transition-colors duration-200 hover:bg-white"
                >
                  <span>
                    {active === LAST ? "Back to Plan" : `Next: ${next.word}`}
                  </span>
                  <ArrowRight
                    className="m-pill-arrow h-4 w-4 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Route */}
          <Reveal delayMs={120}>
            <div className="mt-6 lg:mt-7">
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-7">
                <span
                  aria-hidden="true"
                  className="hidden w-[76px] shrink-0 font-mono text-xs font-semibold tracking-[0.2em] text-metallic lg:block"
                >
                  INTENT
                </span>

                <div className="relative h-[68px] w-full lg:h-[72px] lg:w-auto lg:flex-1">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-2.5 h-px bg-white/[0.22]"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-[9px] h-[3px] shadow-[0_0_18px_rgba(150,214,69,0.45)] transition-[width] duration-[900ms] ${EASE} motion-reduce:transition-none`}
                    style={{
                      width: `${nodePercent(active)}%`,
                      backgroundImage:
                        "linear-gradient(90deg, #064e23, #0d7a38 45%, #96d645)",
                    }}
                  />
                  {STAGES.map((stage, index) => {
                    const on = index === active;
                    const done = index < active;
                    const numeral = String(index + 1).padStart(2, "0");
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        aria-pressed={on}
                        aria-label={`Stage ${index + 1}: ${stage.word}`}
                        onClick={() => selectManually(index)}
                        onKeyDown={(e) => handleRouteKeyDown(e, index)}
                        className="group absolute -top-px flex h-[68px] w-16 -translate-x-1/2 cursor-pointer flex-col items-center lg:h-[72px] lg:w-[150px]"
                        style={{ left: `${nodePercent(index)}%` }}
                      >
                        <span
                          aria-hidden="true"
                          className={`block rounded-full border-2 transition-all duration-[400ms] ${EASE} motion-reduce:transition-none ${
                            on
                              ? "h-[22px] w-[22px] border-growth-lime bg-growth-lime shadow-[0_0_0_7px_rgba(150,214,69,0.18),0_0_24px_rgba(150,214,69,0.5)]"
                              : done
                                ? "mt-[5px] h-3 w-3 border-xii-green bg-xii-green"
                                : "mt-[5px] h-3 w-3 border-white/45 bg-abyssal"
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`font-mono text-[11px] tracking-[0.14em] transition-[color,margin] duration-300 motion-reduce:transition-none lg:text-[13px] ${
                            on
                              ? "mt-3 text-white"
                              : "mt-[17px] text-metallic group-hover:text-white"
                          }`}
                        >
                          <span className="lg:hidden">{numeral}</span>
                          <span className="hidden lg:inline">
                            {numeral}&nbsp;&nbsp;{stage.word.toUpperCase()}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className="hidden w-24 shrink-0 text-right font-mono text-xs font-semibold tracking-[0.2em] text-metallic lg:block"
                >
                  DELIVERY
                </span>

                <div
                  aria-hidden="true"
                  className="mt-1 flex justify-between font-mono text-[11px] font-semibold tracking-[0.2em] text-metallic lg:hidden"
                >
                  <span>INTENT</span>
                  <span>DELIVERY</span>
                </div>
              </div>

              <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-metallic/80 lg:mt-4">
                FROM PROJECT INTENT TO DELIVERY
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
