"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

/* -------------------------------------------------------------------------- */
/*  Autoplay config                                                            */
/* -------------------------------------------------------------------------- */

const OE_AUTOPLAY_MS = 5000;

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
const EASE = "ease-[var(--ease-hydraulic)]";

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function OperationalExcellence() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  // Leave every stage available in the server-rendered markup for no-JavaScript use.
  const hasMounted = useSyncExternalStore(
    subscribeClientRender,
    getClientRenderSnapshot,
    getServerRenderSnapshot,
  );

  const stageAreaRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [clickPaused, setClickPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Observe the stage area (tabs + card) instead of the whole section
  useEffect(() => {
    const node = stageAreaRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) =>
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35, 0.6, 1] },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Pause autoplay when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Keep active tab gently scrolled into view on mobile horizontal strip
  useEffect(() => {
    const btn = tabRefs.current[active];
    if (!btn || typeof window === "undefined" || window.innerWidth >= 640) {
      return;
    }
    btn.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active, prefersReducedMotion]);

  const isRunning =
    !prefersReducedMotion &&
    !userPaused &&
    !clickPaused &&
    inView &&
    tabVisible &&
    !hovered &&
    !focused;

  const isPausedByUser = userPaused || prefersReducedMotion;

  const selectStage = (index: number, fromClick = false) => {
    setActive((index + STAGES.length) % STAGES.length);
    if (fromClick) {
      setClickPaused(true);
    }
  };

  const advanceAuto = () => {
    setActive((prev) => (prev + 1) % STAGES.length);
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectStage(index + 1, false);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectStage(index - 1, false);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectStage(0, false);
    } else if (e.key === "End") {
      e.preventDefault();
      selectStage(LAST, false);
    }
  };

  const containerPad =
    "mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24";

  return (
    <section
      id="operational-excellence"
      aria-labelledby="opex-heading"
      className="relative w-full overflow-hidden pt-[72px] pb-0 sm:pt-16 lg:pt-20"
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

      {/* Contained ambient glow so it never clips the top rounded corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-0 mx-auto h-[360px] max-w-[980px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(13,122,56,0.16) 0%, rgba(6,78,35,0.06) 55%, transparent 100%)",
        }}
      />

      <div className={`relative z-10 ${containerPad}`}>
        {/* Header Row: Title (Left) + Short Intro (Right) */}
        <Reveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 lg:gap-3.5">
                <span
                  aria-hidden="true"
                  className="block h-[1.5px] w-7 bg-growth-lime lg:w-8"
                />
                <p className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-growth-lime lg:text-xs lg:tracking-[0.2em]">
                  Operational Excellence
                </p>
              </div>

              <h2
                id="opex-heading"
                className="mt-4 max-w-[20ch] font-heading text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-4xl lg:mt-3.5 lg:text-[clamp(2.25rem,2.9vw,3rem)] lg:leading-[1.06]"
              >
                Excellence is built into every stage of delivery.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="max-w-[46ch] text-[15.5px] leading-[1.55] text-light-steel/85 sm:text-[16px] sm:leading-[1.6]">
                XII Energy plans, sources, builds, inspects and delivers against
                the requirements of each project and the expectations of the
                client.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Stage Area — Observed for autoplay, pauses on hover/focus/click */}
        <div
          ref={stageAreaRef}
          className="mt-10 lg:mt-11"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => {
            setHovered(false);
            setClickPaused(false);
          }}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          {/* 5-Column Horizontal Tab Rail (scroll-snap on mobile) */}
          <Reveal delayMs={60}>
            <div
              role="tablist"
              aria-label="Project delivery stages"
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-px sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-8"
            >
              {STAGES.map((stage, index) => {
                const isActive = index === active;
                const numeral = String(index + 1).padStart(2, "0");

                return (
                  <button
                    key={stage.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`opex-tab-${stage.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`opex-panel-${stage.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectStage(index, true)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="group m-press-pill relative flex min-w-[84px] shrink-0 snap-start cursor-pointer flex-col items-start border-b border-white/15 pb-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-growth-lime sm:min-w-0"
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.12em] transition-colors duration-300 ${EASE} ${
                        isActive
                          ? "text-white"
                          : "text-metallic/60 group-hover:text-light-steel"
                      }`}
                    >
                      {numeral}
                    </span>
                    <span
                      className={`mt-1.5 font-heading text-[1.1rem] font-bold tracking-[-0.02em] transition-colors duration-300 ${EASE} sm:text-[1.15rem] ${
                        isActive
                          ? "text-white"
                          : "text-light-steel/60 group-hover:text-white"
                      }`}
                    >
                      {stage.word}
                    </span>

                    {/* Crisp 2px xii-green bottom indicator + 5s progress fill */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] overflow-hidden bg-xii-green/30"
                      >
                        <span
                          key={`${stage.id}-${userPaused ? "paused" : "auto"}`}
                          onAnimationEnd={() => {
                            if (isRunning) advanceAuto();
                          }}
                          className="block h-full w-full origin-left bg-xii-green"
                          style={
                            userPaused || prefersReducedMotion
                              ? { transform: "scaleX(1)" }
                              : {
                                  animation: `xii-hero-progress ${OE_AUTOPLAY_MS}ms linear forwards`,
                                  animationPlayState: isRunning
                                    ? "running"
                                    : "paused",
                                }
                          }
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Wide Detail Card — tint preserved, shared 2-row baseline */}
          <Reveal delayMs={120}>
            <div className="m-press-card mt-6 rounded-[30px] border border-white/10 bg-carbon-elevated p-7 sm:p-8 md:rounded-[28px] lg:mt-6 lg:px-12 lg:py-11">
              <div className="grid">
                {STAGES.map((stage, index) => {
                  const isActive = !hasMounted || index === active;

                  return (
                    <div
                      key={stage.id}
                      id={`opex-panel-${stage.id}`}
                      role="tabpanel"
                      aria-labelledby={`opex-tab-${stage.id}`}
                      aria-hidden={!isActive}
                      className={
                        hasMounted
                          ? `col-start-1 row-start-1 grid grid-cols-1 gap-6 transition-[opacity,transform,visibility] duration-500 ${EASE} motion-reduce:transition-none lg:grid-cols-12 lg:gap-x-12 lg:gap-y-7 ${
                              isActive
                                ? "visible translate-y-0 opacity-100"
                                : "invisible pointer-events-none translate-y-3 opacity-0"
                            }`
                          : "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-7"
                      }
                    >
                      {/* Row 1, Left: Stage Title */}
                      <h3 className="font-heading text-[2.35rem] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[clamp(2.5rem,3.6vw,3.35rem)] lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-start">
                        {stage.word}
                      </h3>

                      {/* Row 1, Right: Description */}
                      <p
                        className={`max-w-[58ch] text-[16px] leading-[1.6] text-light-steel/95 transition-[opacity,transform] delay-100 duration-500 ${EASE} motion-reduce:transition-none sm:text-[17.5px] lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:self-start lg:text-[18.5px] ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }`}
                      >
                        {stage.body}
                      </p>

                      {/* Row 2, Left: Tags (shared baseline with CTA & Pause) */}
                      <ul
                        className={`flex min-h-10 flex-wrap items-center gap-2 transition-[opacity,transform] delay-75 duration-500 ${EASE} motion-reduce:transition-none lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-end ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }`}
                        aria-label={`${stage.word} focus areas`}
                      >
                        {stage.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/18 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-light-steel"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      {/* Row 2, Right: Explore Link & Inline Pause Pill */}
                      <div
                        className={`flex w-full flex-wrap items-center justify-between gap-4 transition-[opacity,transform] delay-100 duration-500 ${EASE} motion-reduce:transition-none lg:col-span-8 lg:col-start-5 lg:row-start-2 lg:self-end ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }`}
                      >
                        <Link
                          href={stage.href}
                          tabIndex={isActive ? 0 : -1}
                          className="group/link m-press-pill inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-growth-lime transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-growth-lime sm:min-h-10 sm:text-[15px]"
                        >
                          <span>{stage.cta}</span>
                          <ArrowRight
                            className="m-pill-arrow h-4 w-4 stroke-[2.25] transition-transform duration-200 ease-[var(--ease-hydraulic)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </Link>

                        {!prefersReducedMotion && (
                          <button
                            type="button"
                            tabIndex={isActive ? 0 : -1}
                            aria-pressed={isPausedByUser}
                            aria-label={
                              isPausedByUser
                                ? "Play stage rotation"
                                : "Pause stage rotation"
                            }
                            onClick={() => setUserPaused((p) => !p)}
                            className="m-press-pill inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-light-steel transition-colors duration-200 hover:border-xii-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-growth-lime"
                          >
                            {isPausedByUser ? (
                              <>
                                <Play
                                  className="h-3 w-3 fill-current"
                                  aria-hidden="true"
                                />
                                <span>Play</span>
                              </>
                            ) : (
                              <>
                                <Pause
                                  className="h-3 w-3 fill-current"
                                  aria-hidden="true"
                                />
                                <span>Pause</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
