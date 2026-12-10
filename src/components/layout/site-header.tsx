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

// 2026 Hugeicons / Phosphor Duotone Style:
// 24px grid, smooth 1.65px rounded strokes (round caps & joins) + layered duotone secondary tint
const WHO_WE_ARE_NAV = [
  {
    title: "Company Overview",
    summary:
      "Corporate profile, RC 1624918 heritage, and West African footprint.",
    href: "/who-we-are",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 20.5V6.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C5.78 2 6.62 2 8.3 2h3.4c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C16.5 4.28 16.5 5.12 16.5 6.8v13.7h-13Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 9.5h1.2c1.4 0 2.1 0 2.635.272a2.5 2.5 0 0 1 1.093 1.093c.272.535.272 1.235.272 2.635v7h-5.2V9.5Z"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 6.5h2.5M7.5 10.5h2.5M7.5 14.5h2.5M2 20.5h20"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Leadership & Governance",
    summary: "Executive leadership team and corporate governance framework.",
    href: "/who-we-are#leadership",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="9.5"
          cy="7.5"
          r="3.5"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
        />
        <path
          d="M3.5 19.5c0-3.1 2.686-5.5 6-5.5s6 2.4 6 5.5"
          className="fill-current/15 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M16 5.25a2.75 2.75 0 1 1 0 5.5M18 14.25c1.95.48 3.25 1.98 3.25 3.75"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Vision, Mission & Values",
    summary: "Engineering confidence and operational excellence principles.",
    href: "/who-we-are#values",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          className="fill-current/15 stroke-current"
          strokeWidth="1.65"
        />
        <path
          d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z"
          className="fill-current/30 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1" className="fill-current" />
      </svg>
    ),
  },
  {
    title: "Accreditations & Alliances",
    summary: "Statutory certifications, OEM partners, and technical alliances.",
    href: "/who-we-are#accreditations",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2.5c2.9 2.1 5.8 2.7 7.5 2.9v6.1c0 5.1-3.3 8.8-7.5 10-4.2-1.2-7.5-4.9-7.5-10V5.4c1.7-.2 4.6-.8 7.5-2.9Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m9.25 12.25 1.9 1.9 3.85-4.15"
          className="stroke-current"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function getSolutionIcon(href: string) {
  // 01. Power Generation & Distribution
  if (href.includes("power")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M13.1 2.75 5.6 12.9c-.46.62-.02 1.5.75 1.5H11l-.85 6.85c-.1.82.93 1.24 1.44.59l6.81-9.99c.45-.63 0-1.5-.77-1.5H13.5l.85-6.95c.1-.8-.92-1.23-1.25-.65Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 02. Petroleum Products Supply
  if (href.includes("petroleum")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2.75c2.7 3.45 6.25 7.42 6.25 11.5a6.25 6.25 0 1 1-12.5 0c0-4.08 3.55-8.05 6.25-11.5Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.25 14.5a2.75 2.75 0 0 0 2.75 2.75"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // 03. Engineering, Procurement & Construction
  if (href.includes("epc")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m10.5 2.86-6.25 3.5A2.5 2.5 0 0 0 3 8.54v6.92a2.5 2.5 0 0 0 1.25 2.18l6.25 3.5a3.1 3.1 0 0 0 3 0l6.25-3.5A2.5 2.5 0 0 0 21 15.46V8.54a2.5 2.5 0 0 0-1.25-2.18l-6.25-3.5a3.1 3.1 0 0 0-3 0Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 21.4V12m0 0 8.2-4.6M12 12 3.8 7.4"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 04. Offshore Engineering
  if (href.includes("offshore")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7.5 14.5 9.2 5.4c.18-.95 1.01-1.65 1.97-1.65h1.66c.96 0 1.79.7 1.97 1.65l1.7 9.1H7.5Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.5 14.5h13M8.5 9.25h7M3 18.5c2 0 2 1.25 4 1.25s2-1.25 4-1.25 2 1.25 4 1.25 2-1.25 4-1.25 2 1.25 2 1.25"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // 05. Marine & Logistics
  if (href.includes("marine")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4.2 13.7 11.2 11a2.2 2.2 0 0 1 1.6 0l7 2.7-1.55 4.45c-.35 1-1.3 1.65-2.36 1.65H8.11c-1.06 0-2.01-.65-2.36-1.65L4.2 13.7Z"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.75 12.1V7.25c0-1.1.9-2 2-2h4.5c1.1 0 2 .9 2 2v4.85M12 5.25V2.75"
          className="stroke-current"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 06. Inspection & Integrity Services
  if (href.includes("inspection")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5.5"
          className="fill-current/20 stroke-current"
          strokeWidth="1.65"
        />
        <path
          d="M6.75 12.25h2.2l1.45-3.25 2.75 6 1.7-2.75h2.4"
          className="stroke-current"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 07. Fabrication & Industrial Manufacturing
  if (href.includes("fabrication")) {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
          className="fill-current/25 stroke-current"
          strokeWidth="1.65"
        />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
          className="fill-current/15 stroke-current"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        className="fill-current/20 stroke-current"
        strokeWidth="1.65"
      />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState<
    "who-we-are" | "solutions" | null
  >(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileView, setMobileView] = useState<
    "root" | "who-we-are" | "solutions"
  >("root");

  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. At very top of page: full-bleed transparent over hero and always visible
      if (currentScrollY <= 24) {
        setScrolled(false);
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      setScrolled(true);

      // 2. Hide on scroll down, reveal on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 90) {
        setIsVisible(false);
        setActiveDropdown(null);
        setSearchOpen(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset overlays on route change
  useEffect(() => {
    setActiveDropdown(null);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setMobileView("root");
    setIsVisible(true);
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

  const openDropdown = (menu: "who-we-are" | "solutions") => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setSearchOpen(false);
    setActiveDropdown(menu);
  };

  const closeDropdownDelayed = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  // Floating frosted-glass pill when scrolled on Home OR on white inner pages
  const isPillSurface = !isHome || scrolled;

  const filteredSearch = QUICK_SEARCH_LINKS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-out ${
          isVisible
            ? isPillSurface
              ? "top-3 sm:top-4 translate-y-0"
              : "top-0 translate-y-0"
            : "top-0 -translate-y-[calc(100%+24px)]"
        } ${
          isPillSurface
            ? "px-3.5 sm:px-6 lg:px-8"
            : "bg-linear-to-b from-[#0A130F]/80 via-[#0A130F]/40 to-transparent"
        }`}
      >
        <div
          className={`relative max-w-340 mx-auto grid grid-cols-3 items-center transition-all duration-300 ${
            isPillSurface
              ? "h-16 lg:h-[76px] px-5 sm:px-8 lg:px-10 rounded-full bg-white/75 backdrop-blur-xl backdrop-saturate-150 border border-[#14221C]/12 shadow-[0_14px_38px_rgba(10,19,15,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]"
              : "h-20 lg:h-[92px] px-5 sm:px-8"
          }`}
        >
          {/* LEFT WING: Bold Mobile Hamburger | Desktop Left Links */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => {
                setMobileView("root");
                setMobileMenuOpen(true);
              }}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2 -ml-2 transition-colors cursor-pointer ${
                isPillSurface
                  ? "text-[#14221C] hover:text-[#13753C]"
                  : "text-white hover:text-[#B9D56A]"
              }`}
            >
              <Menu className="w-7 h-7 stroke-[2.5]" />
            </button>

            <nav
              aria-label="Primary Left Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {LEFT_NAV.map((item) => {
                const active = isActive(item.href);
                const isWhoWeAre = item.href === "/who-we-are";
                const isSolutions =
                  item.hasSubmenu || item.href === "/solutions";

                const linkColorClass = (isOpen = false) =>
                  isPillSurface
                    ? isOpen || active
                      ? "text-[#13753C]"
                      : "text-[#14221C] hover:text-[#13753C]"
                    : isOpen || active
                      ? "text-[#B9D56A]"
                      : "text-white hover:text-[#B9D56A]";

                const activeBarClass = isPillSurface
                  ? "bg-[#13753C]"
                  : "bg-[#84B833]";

                // 1. WHO WE ARE TRIGGER
                if (isWhoWeAre) {
                  const isOpen = activeDropdown === "who-we-are";
                  return (
                    <div
                      key={item.href}
                      className={isPillSurface ? "py-6" : "py-8"}
                      onMouseEnter={() => openDropdown("who-we-are")}
                      onMouseLeave={closeDropdownDelayed}
                    >
                      <Link
                        href={item.href}
                        aria-expanded={isOpen}
                        className={`relative inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.01em] transition-colors ${linkColorClass(
                          isOpen,
                        )}`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 stroke-[2.5] transition-transform duration-200 ${
                            isOpen
                              ? isPillSurface
                                ? "rotate-180 text-[#13753C]"
                                : "rotate-180 text-[#B9D56A]"
                              : isPillSurface
                                ? "text-[#14221C]/70"
                                : "text-white/80"
                          }`}
                        />
                        {active && (
                          <span
                            className={`absolute -bottom-2.5 left-0 right-0 h-0.5 ${activeBarClass}`}
                          />
                        )}
                      </Link>
                    </div>
                  );
                }

                // 2. SOLUTIONS TRIGGER
                if (isSolutions) {
                  const isOpen = activeDropdown === "solutions";
                  return (
                    <div
                      key={item.href}
                      className={isPillSurface ? "py-6" : "py-8"}
                      onMouseEnter={() => openDropdown("solutions")}
                      onMouseLeave={closeDropdownDelayed}
                    >
                      <Link
                        href={item.href}
                        aria-expanded={isOpen}
                        className={`relative inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.01em] transition-colors ${linkColorClass(
                          isOpen,
                        )}`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 stroke-[2.5] transition-transform duration-200 ${
                            isOpen
                              ? isPillSurface
                                ? "rotate-180 text-[#13753C]"
                                : "rotate-180 text-[#B9D56A]"
                              : isPillSurface
                                ? "text-[#14221C]/70"
                                : "text-white/80"
                          }`}
                        />
                        {active && (
                          <span
                            className={`absolute -bottom-2.5 left-0 right-0 h-0.5 ${activeBarClass}`}
                          />
                        )}
                      </Link>
                    </div>
                  );
                }

                // 3. STANDARD LINK (SUSTAINABILITY)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative ${
                      isPillSurface ? "py-6" : "py-8"
                    } text-[15px] font-semibold tracking-[-0.01em] transition-colors ${linkColorClass()}`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className={`absolute ${
                          isPillSurface ? "bottom-3.5" : "bottom-5"
                        } left-0 right-0 h-0.5 ${activeBarClass}`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* CENTER ANCHOR: XII Energy Brand Mark (Original Color in Glass Pill) */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="XII Energy and Resources Limited — Home"
              className="group flex items-center justify-center focus:outline-none py-1"
            >
              <Image
                src={
                  isPillSurface
                    ? "/logos/XII-Energy-Logo-Colour-Transparent.png"
                    : "/logos/XII-Energy-Logo-White-Transparent.png"
                }
                alt="XII Energy Emblem"
                width={352}
                height={124}
                quality={100}
                priority
                className={`w-auto object-contain transition-all duration-200 group-hover:scale-[1.02] ${
                  isPillSurface
                    ? "h-10 sm:h-11 lg:h-[48px]"
                    : "h-11 sm:h-12 lg:h-[54px]"
                }`}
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
                    className={`relative ${
                      isPillSurface ? "py-6" : "py-8"
                    } text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                      isPillSurface
                        ? active
                          ? "text-[#13753C]"
                          : "text-[#14221C] hover:text-[#13753C]"
                        : active
                          ? "text-[#B9D56A]"
                          : "text-white hover:text-[#B9D56A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className={`absolute ${
                          isPillSurface ? "bottom-3.5" : "bottom-5"
                        } left-0 right-0 h-0.5 ${
                          isPillSurface ? "bg-[#13753C]" : "bg-[#84B833]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                setActiveDropdown(null);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Search XII Energy"
              className={`p-2 -mr-2 rounded-full transition-colors cursor-pointer ${
                isPillSurface
                  ? "text-[#14221C] hover:text-[#13753C] hover:bg-[#14221C]/5"
                  : "text-white hover:text-[#B9D56A]"
              }`}
            >
              {searchOpen ? (
                <X className="w-6 h-6 lg:w-[24px] lg:h-[24px] stroke-[2.5]" />
              ) : (
                <Search className="w-6 h-6 lg:w-[24px] lg:h-[24px] stroke-[2.5]" />
              )}
            </button>
          </div>

          {/* =========================================================
              FLOATING SPLIT MEGA-MENU (WHO WE ARE)
             ========================================================= */}
          {activeDropdown === "who-we-are" && (
            <div
              onMouseEnter={() => openDropdown("who-we-are")}
              onMouseLeave={closeDropdownDelayed}
              className={`hidden lg:block absolute left-0 right-0 top-full ${
                isPillSurface ? "pt-2.5" : "pt-1.5 px-8"
              } z-50`}
            >
              <div className="rounded-2xl bg-[#0C1713]/[0.98] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-12">
                {/* Left 9 Columns: 2x2 Corporate Links Grid */}
                <div className="col-span-9 p-8 grid grid-cols-2 gap-x-8 gap-y-6">
                  {WHO_WE_ARE_NAV.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      onClick={() => setActiveDropdown(null)}
                      className="group flex items-start gap-4 p-3 -m-3 rounded-xl hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-[#1B382C] to-[#11221B] border border-[#78A94C]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#B9D56A] group-hover:from-[#13753C] group-hover:to-[#2C8548] group-hover:border-[#B9D56A]/60 group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-all">
                        {entry.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-[15px] text-white group-hover:text-[#B9D56A] leading-snug transition-colors">
                          {entry.title}
                        </div>
                        <p className="text-[12.5px] text-[#B8BEC2]/85 leading-[1.5] mt-1">
                          {entry.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Right 3 Columns: Illuminated Spotlight Panel */}
                <div className="col-span-3 relative p-7 border-l border-white/10 bg-[radial-gradient(circle_at_85%_15%,rgba(19,117,60,0.45)_0%,rgba(24,59,75,0.35)_52%,rgba(12,23,19,0.95)_100%)] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B9D56A]">
                      RC 1624918 &bull; NIGERIA
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-white/90 mt-3">
                      Integrated African energy, engineering, and infrastructure
                      execution across Lagos, Port Harcourt, and West Africa.
                    </p>
                  </div>

                  <Link
                    href="/who-we-are"
                    onClick={() => setActiveDropdown(null)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-linear-to-r from-[#13753C] to-[#2C8548] hover:from-[#1A8A49] hover:to-[#78A94C] text-white font-semibold text-[13.5px] shadow-[0_8px_24px_rgba(19,117,60,0.4)] transition-all"
                  >
                    <span>Explore XII Energy</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================
              FLOATING SPLIT MEGA-MENU (SOLUTIONS)
             ========================================================= */}
          {activeDropdown === "solutions" && (
            <div
              onMouseEnter={() => openDropdown("solutions")}
              onMouseLeave={closeDropdownDelayed}
              className={`hidden lg:block absolute left-0 right-0 top-full ${
                isPillSurface ? "pt-2.5" : "pt-1.5 px-8"
              } z-50`}
            >
              <div className="rounded-2xl bg-[#0C1713]/[0.98] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-12">
                {/* Left 9 Columns: 3-Column Capabilities Matrix */}
                <div className="col-span-9 p-8 grid grid-cols-3 gap-x-7 gap-y-6">
                  {SOLUTIONS_NAV.map((sol) => {
                    const subActive = pathname === sol.href;
                    return (
                      <Link
                        key={sol.href}
                        href={sol.href}
                        onClick={() => setActiveDropdown(null)}
                        className={`group flex items-start gap-3.5 p-2.5 -m-2.5 rounded-xl transition-colors ${
                          subActive
                            ? "bg-white/[0.06]"
                            : "hover:bg-white/[0.04]"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-[#1B382C] to-[#11221B] border border-[#78A94C]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#B9D56A] group-hover:from-[#13753C] group-hover:to-[#2C8548] group-hover:border-[#B9D56A]/60 group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-all">
                          {getSolutionIcon(sol.href)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-heading font-bold text-[14px] text-white group-hover:text-[#B9D56A] leading-snug transition-colors">
                            {sol.title}
                          </div>
                          <p className="text-[12px] text-[#B8BEC2]/85 leading-[1.48] mt-1 line-clamp-2">
                            {sol.summary}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Right 3 Columns: Illuminated Spotlight Panel */}
                <div className="col-span-3 relative p-7 border-l border-white/10 bg-[radial-gradient(circle_at_85%_15%,rgba(19,117,60,0.45)_0%,rgba(24,59,75,0.35)_52%,rgba(12,23,19,0.95)_100%)] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B9D56A]">
                      07 SERVICE VERTICALS
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-white/90 mt-3">
                      Turnkey EPC, offshore engineering, power distribution,
                      petroleum supply, and certified asset integrity.
                    </p>
                  </div>

                  <Link
                    href="/solutions"
                    onClick={() => setActiveDropdown(null)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-linear-to-r from-[#13753C] to-[#2C8548] hover:from-[#1A8A49] hover:to-[#78A94C] text-white font-semibold text-[13.5px] shadow-[0_8px_24px_rgba(19,117,60,0.4)] transition-all"
                  >
                    <span>Browse all solutions</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* EXPANDABLE ENTERPRISE SEARCH BAR */}
        {searchOpen && (
          <div
            className={
              isPillSurface
                ? "max-w-340 mx-auto mt-2.5 rounded-2xl bg-[#0C1713]/[0.97] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
                : "bg-[#14221C] border-t border-white/10 shadow-2xl"
            }
          >
            <div className="max-w-230 mx-auto px-5 sm:px-8 py-8">
              <div className="relative flex items-center border-b-2 border-[#13753C] pb-3">
                <Search className="w-6 h-6 stroke-[2.5] text-[#B9D56A] mr-3 shrink-0" />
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
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.25] text-[#B9D56A]" />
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

      {/* MOBILE FULL-SCREEN DRAWER */}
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
              {mobileView !== "root" ? (
                <button
                  type="button"
                  onClick={() => setMobileView("root")}
                  className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#B9D56A]"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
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
                <X className="w-7 h-7 stroke-[2.5]" />
              </button>
            </div>

            {/* Root Mobile Menu View */}
            {mobileView === "root" && (
              <nav className="px-6 pt-6 pb-8 space-y-1">
                <button
                  type="button"
                  onClick={() => setMobileView("who-we-are")}
                  className="w-full flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors text-left"
                >
                  <span>Who we are</span>
                  <ChevronRight className="w-6 h-6 stroke-[2.5] text-[#B9D56A]" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileView("solutions")}
                  className="w-full flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors text-left"
                >
                  <span>Solutions</span>
                  <ChevronRight className="w-6 h-6 stroke-[2.5] text-[#B9D56A]" />
                </button>

                <Link
                  href="/sustainability"
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-[#B9D56A] border-b border-white/10 transition-colors"
                >
                  <span>Sustainability</span>
                  <ChevronRight className="w-6 h-6 stroke-[2.5] text-white/80" />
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

            {/* Sub-level Who We Are Drill-Down View */}
            {mobileView === "who-we-are" && (
              <div className="px-6 pt-6 pb-8">
                <Link
                  href="/who-we-are"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-[#B9D56A] mb-4"
                >
                  <span>About XII Energy</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                </Link>

                <div className="divide-y divide-white/10">
                  {WHO_WE_ARE_NAV.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      className="flex items-start gap-3.5 py-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-[#1B382C] to-[#11221B] border border-[#78A94C]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#B9D56A] flex items-center justify-center shrink-0 mt-0.5">
                        {entry.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-heading font-bold text-[16px] text-white group-hover:text-[#B9D56A]">
                          {entry.title}
                        </div>
                        <p className="text-[12.5px] text-[#B8BEC2] mt-0.5">
                          {entry.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Sub-level Solutions Drill-Down View */}
            {mobileView === "solutions" && (
              <div className="px-6 pt-6 pb-8">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-[#B9D56A] mb-4"
                >
                  <span>Solutions Overview</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                </Link>

                <div className="divide-y divide-white/10">
                  {SOLUTIONS_NAV.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="flex items-start gap-3.5 py-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-[#1B382C] to-[#11221B] border border-[#78A94C]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#B9D56A] flex items-center justify-center shrink-0 mt-0.5">
                        {getSolutionIcon(sol.href)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#B9D56A]">
                            {sol.code} • {sol.domain}
                          </span>
                          <ArrowUpRight className="w-4 h-4 stroke-[2.25] text-white/50 group-hover:text-[#B9D56A]" />
                        </div>
                        <div className="font-heading font-bold text-[16px] text-white group-hover:text-[#B9D56A] mt-0.5">
                          {sol.title}
                        </div>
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
              <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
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
