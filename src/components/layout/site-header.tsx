"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import {
  LEFT_NAV,
  RIGHT_NAV,
  SOLUTIONS_NAV,
  QUICK_SEARCH_LINKS,
} from "@/config/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileView, setMobileView] = useState<"root" | "solutions">("root");

  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset overlays on route change
  useEffect(() => {
    setSolutionsOpen(false);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setMobileView("root");
  }, [pathname]);

  // Autofocus search input when opened
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  // Lock body scroll when mobile drawer or search modal is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, searchOpen]);

  const openSolutions = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setSearchOpen(false);
    setSolutionsOpen(true);
  };

  const closeSolutionsDelayed = () => {
    closeTimerRef.current = setTimeout(() => {
      setSolutionsOpen(false);
    }, 150);
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  // Transparent over Hero on Home until scrolled or menu active; solid dark otherwise
  const isSolidSurface = !isHome || scrolled || solutionsOpen || searchOpen;

  const filteredSearch = QUICK_SEARCH_LINKS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolidSurface
            ? "bg-[#14221C]/95 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.32)]"
            : "bg-linear-to-b from-[#0A130F]/80 via-[#0A130F]/40 to-transparent"
        }`}
      >
        <div className="max-w-340 mx-auto px-5 sm:px-8 h-20 lg:h-21 grid grid-cols-3 items-center">
          {/* LEFT WING: Mobile Hamburger | Desktop Left Links */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => {
                setMobileView("root");
                setMobileMenuOpen(true);
              }}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-white hover:text-[#B9D56A] transition-colors"
            >
              <Menu className="w-6 h-6 stroke-2" />
            </button>

            <nav
              aria-label="Primary Left Navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {LEFT_NAV.map((item) => {
                const active = isActive(item.href);

                if (item.hasSubmenu) {
                  return (
                    <div
                      key={item.href}
                      className="relative py-7"
                      onMouseEnter={openSolutions}
                      onMouseLeave={closeSolutionsDelayed}
                    >
                      <Link
                        href={item.href}
                        aria-expanded={solutionsOpen}
                        className={`inline-flex items-center gap-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                          active || solutionsOpen
                            ? "text-[#B9D56A]"
                            : "text-white hover:text-[#B9D56A]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            solutionsOpen
                              ? "rotate-180 text-[#B9D56A]"
                              : "text-white/70"
                          }`}
                        />
                      </Link>
                      {active && (
                        <span className="absolute bottom-4 left-0 right-0 h-0.5 bg-[#84B833]" />
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-7 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                      active
                        ? "text-[#B9D56A]"
                        : "text-white hover:text-[#B9D56A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute bottom-4 left-0 right-0 h-0.5 bg-[#84B833]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* CENTER ANCHOR: XII Energy Brand Mark */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="XII Energy and Resources Limited — Home"
              className="group flex flex-col items-center focus:outline-none"
            >
              <span className="font-heading font-extrabold text-[11px] tracking-[0.2em] uppercase text-white/90 group-hover:text-[#B9D56A] transition-colors mb-1">
                XII Energy
              </span>
              <Image
                src="/logos/xii-logo.svg"
                alt="XII Energy Emblem"
                width={96}
                height={34}
                priority
                className="h-7 sm:h-8 w-auto object-contain brightness-110"
              />
            </Link>
          </div>

          {/* RIGHT WING: Desktop Right Links + Search Trigger */}
          <div className="flex items-center justify-end gap-8">
            <nav
              aria-label="Primary Right Navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {RIGHT_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-7 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                      active
                        ? "text-[#B9D56A]"
                        : "text-white hover:text-[#B9D56A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute bottom-4 left-0 right-0 h-0.5 bg-[#84B833]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                setSolutionsOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Search XII Energy"
              className="p-2 -mr-2 text-white hover:text-[#B9D56A] transition-colors"
            >
              {searchOpen ? (
                <X className="w-5 h-5 stroke-[2.2]" />
              ) : (
                <Search className="w-5 h-5 stroke-[2.2]" />
              )}
            </button>
          </div>
        </div>

        {/* DESKTOP SOLUTIONS MEGA-PANEL */}
        {solutionsOpen && (
          <div
            onMouseEnter={openSolutions}
            onMouseLeave={closeSolutionsDelayed}
            className="hidden lg:block bg-[#14221C] border-t border-white/10 shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="max-w-340 mx-auto px-8 py-10 grid grid-cols-12 gap-8">
              {/* Left Overview Card */}
              <div className="col-span-4 bg-[#20282D] border border-white/10 p-7 rounded-xs flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(125deg, #183B4B 0%, #13753C 65%, #78A94C 100%)",
                  }}
                />
                <div className="relative z-10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9D56A]">
                    WHAT WE DO • 07 VERTICALS
                  </span>
                  <h3 className="font-heading font-bold text-[24px] text-white leading-tight mt-2.5">
                    Engineering Confidence. Powering Progress.
                  </h3>
                  <p className="text-[14px] text-[#B8BEC2] leading-relaxed mt-3">
                    Multidisciplinary EPC execution, offshore &amp; marine
                    logistics, power infrastructure, petroleum supply, and
                    certified asset integrity.
                  </p>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-white/15 flex items-center justify-between">
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B9D56A] hover:text-white transition-colors"
                  >
                    <span>Explore all solutions</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <span className="font-mono text-[11px] text-[#B8BEC2]">
                    NIGERIA &amp; WEST AFRICA
                  </span>
                </div>
              </div>

              {/* Right 7 Capabilities Grid */}
              <div className="col-span-8 grid grid-cols-2 gap-3">
                {SOLUTIONS_NAV.map((sol) => {
                  const subActive = pathname === sol.href;
                  return (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className={`group p-4 rounded-xs border transition-all flex items-start justify-between gap-3 ${
                        subActive
                          ? "bg-[#20282D] border-[#84B833]"
                          : "bg-[#20282D]/60 hover:bg-[#20282D] border-white/10 hover:border-[#2C8548]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#B9D56A]">
                            {sol.code}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B8BEC2]/70">
                            • {sol.domain}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-[15px] text-white group-hover:text-[#B9D56A] transition-colors mt-1">
                          {sol.title}
                        </h4>
                        <p className="text-[12.5px] text-[#B8BEC2] leading-snug mt-1">
                          {sol.summary}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#B9D56A] shrink-0 mt-0.5 transition-colors" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* EXPANDABLE ENTERPRISE SEARCH BAR */}
        {searchOpen && (
          <div className="bg-[#14221C] border-t border-white/10 shadow-2xl">
            <div className="max-w-230 mx-auto px-5 sm:px-8 py-8">
              <div className="relative flex items-center border-b-2 border-[#13753C] pb-3">
                <Search className="w-5 h-5 text-[#B9D56A] mr-3 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search capabilities, EPC projects, NDT inspection, HSE..."
                  className="w-full bg-transparent text-white placeholder-[#B8BEC2]/60 text-[18px] font-sans focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-mono uppercase text-[#B8BEC2] hover:text-white ml-3"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8BEC2]">
                  {searchQuery
                    ? "Matching Capabilities & Pages"
                    : "Quick Access"}
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {filteredSearch.length > 0 ? (
                    filteredSearch.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#20282D] hover:bg-[#13753C] text-white text-[13px] rounded-xs border border-white/10 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#B9D56A]" />
                      </Link>
                    ))
                  ) : (
                    <p className="text-[14px] text-[#B8BEC2]">
                      No direct capability match.{" "}
                      <Link
                        href="/contact"
                        className="text-[#B9D56A] underline"
                      >
                        Submit a technical enquiry to our engineering desk.
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE FULL-SCREEN DRAWER (Exact Reference Pattern in XII Abyssal Dark) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-60 bg-[#14221C] text-white flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          {/* Top Bar inside Drawer */}
          <div>
            <div className="h-20 px-5 flex items-center justify-between border-b border-white/10">
              {mobileView === "solutions" ? (
                <button
                  type="button"
                  onClick={() => setMobileView("root")}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#B9D56A]"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BEC2]">
                  XII ENERGY MENU
                </span>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 text-white hover:text-[#B9D56A] transition-colors"
              >
                <X className="w-6 h-6 stroke-2" />
              </button>
            </div>

            {/* Root Mobile Menu View */}
            {mobileView === "root" && (
              <nav className="px-6 pt-6 pb-8 space-y-1">
                <Link
                  href="/who-we-are"
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors"
                >
                  <span>Who we are</span>
                  <ChevronRight className="w-5 h-5 text-white/70" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileView("solutions")}
                  className="w-full flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors text-left"
                >
                  <span>Solutions</span>
                  <ChevronRight className="w-5 h-5 text-[#B9D56A]" />
                </button>

                <Link
                  href="/sustainability"
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors"
                >
                  <span>Sustainability</span>
                  <ChevronRight className="w-5 h-5 text-white/70" />
                </Link>

                <Link
                  href="/projects"
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors"
                >
                  <span>Projects</span>
                </Link>

                <Link
                  href="/contact"
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-[#B9D56A] hover:text-white transition-colors"
                >
                  <span>Contact us</span>
                </Link>
              </nav>
            )}

            {/* Sub-level Solutions Drill-Down View */}
            {mobileView === "solutions" && (
              <div className="px-6 pt-6 pb-8">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-[#B9D56A] mb-4"
                >
                  <span>Solutions Overview</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <div className="divide-y divide-white/10">
                  {SOLUTIONS_NAV.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="block py-3.5 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[#B9D56A]">
                          {sol.code} • {sol.domain}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-[#B9D56A]" />
                      </div>
                      <div className="font-heading font-bold text-[17px] text-white group-hover:text-[#B9D56A] mt-0.5">
                        {sol.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="px-6 py-6 border-t border-white/10 bg-[#0E1814]">
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#13753C] hover:bg-[#2C8548] text-white font-semibold text-[15px] py-3.5 rounded-xs transition-colors"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="font-mono text-[11px] text-[#B8BEC2] text-center mt-3 tracking-wider">
              LAGOS • PORT HARCOURT • ABUJA
            </p>
          </div>
        </div>
      )}
    </>
  );
}
