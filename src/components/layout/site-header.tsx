"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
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
  WHO_WE_ARE_NAV,
  QUICK_SEARCH_LINKS,
} from "@/config/navigation";

function getWhoWeAreIcon(id: string) {
  switch (id) {
    case "overview":
      return (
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
      );
    case "vision-mission":
      return (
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
      );
    case "leadership":
      return (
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
      );
    default:
      return (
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
      );
  }
}

function getSolutionIcon(slug: string) {
  switch (slug) {
    case "power-generation-distribution":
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
    case "petroleum-products-supply":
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
    case "epc-services":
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
    case "offshore-engineering":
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
    case "marine-logistics":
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
    case "inspection-integrity":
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
    default:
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
}

type OverlayState =
  | { path: string; kind: "dropdown"; menu: "who-we-are" | "solutions" }
  | { path: string; kind: "search" }
  | { path: string; kind: "mobile"; view: "root" | "who-we-are" | "solutions" }
  | null;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [overlay, setOverlay] = useState<OverlayState>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const headerRef = useRef<HTMLElement | null>(null);
  const mobileDialogRef = useRef<HTMLDivElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);
  const searchTriggerRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const whoWeAreTriggerRef = useRef<HTMLButtonElement | null>(null);
  const solutionsTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);

  // Scoped to current pathname automatically: zero cascading setState in effects
  const activeOverlay = overlay && overlay.path === pathname ? overlay : null;
  const activeDropdown =
    activeOverlay?.kind === "dropdown" ? activeOverlay.menu : null;
  const searchOpen = activeOverlay?.kind === "search";
  const mobileMenuOpen = activeOverlay?.kind === "mobile";
  const mobileView =
    activeOverlay?.kind === "mobile" ? activeOverlay.view : "root";

  const closeAll = useCallback(() => {
    setOverlay(null);
  }, []);

  const openDropdown = useCallback(
    (menu: "who-we-are" | "solutions") => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      setOverlay({ path: pathname, kind: "dropdown", menu });
    },
    [pathname],
  );

  const closeDropdownDelayed = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      setOverlay((curr) => (curr?.kind === "dropdown" ? null : curr));
    }, 150);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 24) {
        setScrolled(false);
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      setScrolled(true);

      const overlayActive = activeOverlay !== null;
      const focusInsideHeader = Boolean(
        headerRef.current &&
        document.activeElement &&
        headerRef.current.contains(document.activeElement),
      );

      if (
        !overlayActive &&
        !focusInsideHeader &&
        currentScrollY > lastScrollY.current &&
        currentScrollY > 90
      ) {
        setIsVisible(false);
      } else if (
        overlayActive ||
        focusInsideHeader ||
        currentScrollY < lastScrollY.current
      ) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeOverlay]);

  // Body scroll lock & inert handling while mobile drawer or search dialog is active
  useEffect(() => {
    const shouldLock = mobileMenuOpen || searchOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";

    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");
    if (mobileMenuOpen) {
      mainEl?.setAttribute("inert", "");
      footerEl?.setAttribute("inert", "");
    } else {
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
    }

    return () => {
      document.body.style.overflow = "";
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
    };
  }, [mobileMenuOpen, searchOpen]);

  // Global Escape handler & Mobile Dialog Focus Trap
  useEffect(() => {
    if (!activeOverlay) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        const kind = activeOverlay.kind;
        const prevDropdown =
          activeOverlay.kind === "dropdown" ? activeOverlay.menu : null;
        setOverlay(null);

        requestAnimationFrame(() => {
          if (kind === "mobile") mobileTriggerRef.current?.focus();
          else if (kind === "search") searchTriggerRef.current?.focus();
          else if (prevDropdown === "who-we-are")
            whoWeAreTriggerRef.current?.focus();
          else if (prevDropdown === "solutions")
            solutionsTriggerRef.current?.focus();
        });
        return;
      }

      if (
        e.key === "Tab" &&
        activeOverlay.kind === "mobile" &&
        mobileDialogRef.current
      ) {
        const focusables =
          mobileDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeOverlay]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const isPillSurface = !isHome || scrolled;

  const filteredSearch = QUICK_SEARCH_LINKS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <header
        ref={headerRef}
        data-surface={isPillSurface ? "light" : "dark"}
        onBlur={(e) => {
          if (
            activeDropdown &&
            !e.currentTarget.contains(e.relatedTarget as Node | null)
          ) {
            setOverlay(null);
          }
        }}
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-out ${
          isVisible || activeOverlay
            ? isPillSurface
              ? "top-3 sm:top-4 translate-y-0"
              : "top-0 translate-y-0"
            : "top-0 -translate-y-[calc(100%+24px)]"
        } ${
          isPillSurface
            ? "px-3.5 sm:px-6 lg:px-8"
            : "bg-linear-to-b from-abyssal/80 via-abyssal/40 to-transparent"
        }`}
      >
        <div
          className={`relative max-w-[1360px] mx-auto grid grid-cols-3 items-center transition-all duration-300 ${
            isPillSurface
              ? "h-16 lg:h-[76px] px-5 sm:px-8 lg:px-10 rounded-full bg-white/80 backdrop-blur-xl backdrop-saturate-150 border border-abyssal/12 shadow-[0_14px_38px_rgba(9,19,14,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]"
              : "h-20 lg:h-[92px] px-5 sm:px-8"
          }`}
        >
          {/* LEFT WING */}
          <div className="flex items-center justify-start">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => {
                setOverlay({ path: pathname, kind: "mobile", view: "root" });
                requestAnimationFrame(() => mobileCloseRef.current?.focus());
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className={`lg:hidden min-w-11 min-h-11 inline-flex items-center justify-start -ml-2 px-2 transition-colors cursor-pointer ${
                isPillSurface
                  ? "text-abyssal hover:text-xii-green"
                  : "text-white hover:text-growth-lime"
              }`}
            >
              <Menu className="w-7 h-7 stroke-[2.25]" aria-hidden="true" />
            </button>

            <nav
              aria-label="Primary Left Navigation"
              className="hidden lg:flex items-center gap-6"
            >
              {LEFT_NAV.map((item) => {
                const active = isActive(item.href);
                const isWhoWeAre = item.href === "/who-we-are";
                const isSolutions = item.href === "/solutions";

                const linkColorClass = (isOpen = false) =>
                  isPillSurface
                    ? isOpen || active
                      ? "text-xii-green"
                      : "text-abyssal hover:text-xii-green"
                    : isOpen || active
                      ? "text-growth-lime"
                      : "text-white hover:text-growth-lime";

                const activeBarClass = isPillSurface
                  ? "bg-xii-green"
                  : "bg-growth-lime";

                if (isWhoWeAre || isSolutions) {
                  const menuKey = isWhoWeAre ? "who-we-are" : "solutions";
                  const isOpen = activeDropdown === menuKey;
                  const panelId = `${menuKey}-mega-menu`;
                  const triggerRef = isWhoWeAre
                    ? whoWeAreTriggerRef
                    : solutionsTriggerRef;

                  return (
                    <div
                      key={item.href}
                      className={`flex items-center gap-1 ${
                        isPillSurface ? "py-5" : "py-7"
                      }`}
                      onMouseEnter={() => openDropdown(menuKey)}
                      onMouseLeave={closeDropdownDelayed}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={closeAll}
                        className={`relative inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] transition-colors py-1 ${linkColorClass(
                          isOpen,
                        )}`}
                      >
                        <span className="link-underline pb-0.5">
                          {item.label}
                        </span>
                        {active && (
                          <span
                            className={`absolute -bottom-1.5 left-0 right-0 h-0.5 ${activeBarClass}`}
                          />
                        )}
                      </Link>
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-label={`${isOpen ? "Close" : "Open"} ${item.label} menu`}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          isOpen ? closeAll() : openDropdown(menuKey)
                        }
                        className={`p-1.5 -mr-1 rounded-xs transition-colors cursor-pointer ${linkColorClass(
                          isOpen,
                        )}`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 stroke-[2.25] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeAll}
                    className={`relative ${
                      isPillSurface ? "py-6" : "py-8"
                    } text-[15px] font-semibold tracking-[-0.01em] transition-colors ${linkColorClass()}`}
                  >
                    <span className="link-underline pb-0.5">{item.label}</span>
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

          {/* CENTER LOGO */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="XII Energy and Resources Limited — Home"
              onClick={closeAll}
              className="group flex items-center justify-center"
            >
              <span
                className="logo-glossy-white"
                data-state={isPillSurface ? "scrolled" : "hero"}
              >
                <span className="relative block h-10 sm:h-11 lg:h-[48px] aspect-[1501/689] transition-transform duration-200 group-hover:scale-[1.02]">
                  <Image
                    src="/logos/XII-Energy-Logo-Colour-Transparent.png"
                    alt="XII Energy Emblem"
                    fill
                    sizes="(max-width: 1024px) 104px, 112px"
                    quality={85}
                    priority
                    className="object-contain"
                  />
                </span>
              </span>
            </Link>
          </div>

          {/* RIGHT WING */}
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
                    aria-current={active ? "page" : undefined}
                    onClick={closeAll}
                    className={`relative ${
                      isPillSurface ? "py-6" : "py-8"
                    } text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                      isPillSurface
                        ? active
                          ? "text-xii-green"
                          : "text-abyssal hover:text-xii-green"
                        : active
                          ? "text-growth-lime"
                          : "text-white hover:text-growth-lime"
                    }`}
                  >
                    <span className="link-underline pb-0.5">{item.label}</span>
                    {active && (
                      <span
                        className={`absolute ${
                          isPillSurface ? "bottom-3.5" : "bottom-5"
                        } left-0 right-0 h-0.5 ${
                          isPillSurface ? "bg-xii-green" : "bg-growth-lime"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              ref={searchTriggerRef}
              type="button"
              onClick={() => {
                if (searchOpen) {
                  setOverlay(null);
                  setSearchQuery("");
                } else {
                  setSearchQuery("");
                  setOverlay({ path: pathname, kind: "search" });
                  requestAnimationFrame(() => searchInputRef.current?.focus());
                }
              }}
              aria-label={
                searchOpen ? "Close site search" : "Search XII Energy"
              }
              aria-expanded={searchOpen}
              aria-controls="site-search-dialog"
              className={`min-w-11 min-h-11 inline-flex items-center justify-center -mr-2 rounded-full transition-colors cursor-pointer ${
                isPillSurface
                  ? "text-abyssal hover:text-xii-green hover:bg-abyssal/5"
                  : "text-white hover:text-growth-lime"
              }`}
            >
              {searchOpen ? (
                <X className="w-6 h-6 stroke-[2.25]" aria-hidden="true" />
              ) : (
                <Search className="w-6 h-6 stroke-[2.25]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* DESKTOP MEGA-MENU: WHO WE ARE */}
          {activeDropdown === "who-we-are" && (
            <div
              id="who-we-are-mega-menu"
              data-surface="dark"
              onMouseEnter={() => openDropdown("who-we-are")}
              onMouseLeave={closeDropdownDelayed}
              className={`mega-menu-enter hidden lg:block absolute left-0 right-0 top-full ${
                isPillSurface ? "pt-2.5" : "pt-1.5 px-8"
              } z-50`}
            >
              <div className="rounded-2xl bg-abyssal/[0.98] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-12">
                <div className="col-span-9 p-8 grid grid-cols-2 gap-4">
                  {WHO_WE_ARE_NAV.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      onClick={closeAll}
                      className="group card-top-lit card-top-lit-interactive flex items-start gap-4 p-4 rounded-sm"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-forest/70 to-abyssal border border-energy-green/35 text-growth-lime group-hover:from-xii-green group-hover:to-eng-green group-hover:border-growth-lime/60 group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-all">
                        {getWhoWeAreIcon(entry.id)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-[15px] text-white group-hover:text-growth-lime leading-snug transition-colors">
                          <span className="link-underline link-underline-group pb-0.5">
                            {entry.title}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-metallic/85 leading-[1.5] mt-1">
                          {entry.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="col-span-3 relative p-7 border-l border-white/10 bg-[radial-gradient(circle_at_85%_15%,rgba(13,122,56,0.45)_0%,rgba(16,46,61,0.35)_52%,rgba(9,19,14,0.95)_100%)] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-growth-lime">
                      INCORPORATED OCT 2019 &bull; NIGERIA
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-white/90 mt-3">
                      Energy, engineering, and asset support services built
                      around strategic partnerships and multidisciplinary
                      execution.
                    </p>
                  </div>

                  <Link
                    href="/who-we-are"
                    onClick={closeAll}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-linear-to-r from-xii-green to-eng-green hover:from-eng-green hover:to-energy-green text-white font-semibold text-[13.5px] transition-all min-h-11"
                  >
                    <span>Who We Are</span>
                    <ArrowUpRight
                      className="w-4 h-4 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* DESKTOP MEGA-MENU: SOLUTIONS */}
          {activeDropdown === "solutions" && (
            <div
              id="solutions-mega-menu"
              data-surface="dark"
              onMouseEnter={() => openDropdown("solutions")}
              onMouseLeave={closeDropdownDelayed}
              className={`mega-menu-enter hidden lg:block absolute left-0 right-0 top-full ${
                isPillSurface ? "pt-2.5" : "pt-1.5 px-8"
              } z-50`}
            >
              <div className="rounded-2xl bg-abyssal/[0.98] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-12">
                <div className="col-span-9 p-8 grid grid-cols-3 gap-4">
                  {SOLUTIONS_NAV.map((sol) => {
                    const subActive = pathname === sol.href;
                    return (
                      <Link
                        key={sol.href}
                        href={sol.href}
                        onClick={closeAll}
                        className={`group card-top-lit card-top-lit-interactive flex items-start gap-3.5 p-3.5 rounded-sm ${
                          subActive ? "border-growth-lime/55" : ""
                        }`}
                      >
                        <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-forest/70 to-abyssal border border-energy-green/35 text-growth-lime group-hover:from-xii-green group-hover:to-eng-green group-hover:border-growth-lime/60 group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-all">
                          {getSolutionIcon(sol.slug)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-heading font-bold text-[14px] text-white group-hover:text-growth-lime leading-snug transition-colors">
                            <span className="link-underline link-underline-group pb-0.5">
                              {sol.title}
                            </span>
                          </div>
                          <p className="text-[12px] text-metallic/85 leading-[1.48] mt-1 line-clamp-2">
                            {sol.summary}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="col-span-3 relative p-7 border-l border-white/10 bg-[radial-gradient(circle_at_85%_15%,rgba(13,122,56,0.45)_0%,rgba(16,46,61,0.35)_52%,rgba(9,19,14,0.95)_100%)] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-growth-lime">
                      07 SOLUTION PILLARS
                    </span>
                    <p className="text-[13.5px] leading-[1.6] text-white/90 mt-3">
                      Power infrastructure, petroleum supply, EPC, offshore
                      engineering, haulage, inspection, and industrial
                      fabrication.
                    </p>
                  </div>

                  <Link
                    href="/solutions"
                    onClick={closeAll}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-linear-to-r from-xii-green to-eng-green hover:from-eng-green hover:to-energy-green text-white font-semibold text-[13.5px] transition-all min-h-11"
                  >
                    <span>All Solutions</span>
                    <ArrowUpRight
                      className="w-4 h-4 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SEARCH DIALOG */}
        {searchOpen && (
          <div
            id="site-search-dialog"
            data-surface="dark"
            role="dialog"
            aria-modal="true"
            aria-label="Search XII Energy capabilities and pages"
            className={
              isPillSurface
                ? "max-w-[1360px] mx-auto mt-2.5 rounded-2xl bg-abyssal/[0.98] backdrop-blur-2xl ring-1 ring-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
                : "bg-abyssal border-t border-white/10 shadow-2xl"
            }
          >
            <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8">
              <div className="relative flex items-center border-b-2 border-xii-green pb-3">
                <Search
                  className="w-6 h-6 stroke-[2.25] text-growth-lime mr-3 shrink-0"
                  aria-hidden="true"
                />
                <label htmlFor="site-search-input" className="sr-only">
                  Search capabilities and pages
                </label>
                <input
                  id="site-search-input"
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search solutions, capabilities, QHSE, or contact..."
                  className="w-full bg-transparent text-white placeholder-metallic/60 text-[18px] font-sans focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      searchInputRef.current?.focus();
                    }}
                    className="text-xs font-mono uppercase text-metallic hover:text-white ml-3 px-2 py-2 min-h-11 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    requestAnimationFrame(() =>
                      searchTriggerRef.current?.focus(),
                    );
                  }}
                  aria-label="Close search dialog"
                  className="text-xs font-mono uppercase text-growth-lime hover:text-white ml-3 px-2 py-2 min-h-11 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-metallic">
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
                        onClick={closeAll}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-carbon hover:bg-xii-green text-white text-[13.5px] rounded-xs border border-white/10 transition-colors min-h-11"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 stroke-[2.25] text-growth-lime"
                          aria-hidden="true"
                        />
                      </Link>
                    ))
                  ) : (
                    <p className="text-[14px] text-metallic">
                      No matching page or capability found.{" "}
                      <Link
                        href="/contact"
                        onClick={closeAll}
                        className="text-growth-lime underline"
                      >
                        Send an enquiry via our contact form.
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
          id="mobile-nav-drawer"
          data-surface="dark"
          ref={mobileDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[60] bg-abyssal text-white flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <div>
            <div className="h-20 px-5 flex items-center justify-between border-b border-white/10">
              {mobileView !== "root" ? (
                <button
                  type="button"
                  onClick={() =>
                    setOverlay({ path: pathname, kind: "mobile", view: "root" })
                  }
                  className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-growth-lime min-h-11 px-1 cursor-pointer"
                >
                  <ChevronLeft
                    className="w-6 h-6 stroke-[2.25]"
                    aria-hidden="true"
                  />
                  <span>Back</span>
                </button>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-metallic">
                  XII ENERGY MENU
                </span>
              )}

              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => {
                  closeAll();
                  requestAnimationFrame(() =>
                    mobileTriggerRef.current?.focus(),
                  );
                }}
                aria-label="Close navigation menu"
                className="min-w-11 min-h-11 inline-flex items-center justify-end -mr-2 px-2 text-white hover:text-growth-lime transition-colors cursor-pointer"
              >
                <X className="w-7 h-7 stroke-[2.25]" aria-hidden="true" />
              </button>
            </div>

            {mobileView === "root" && (
              <nav
                aria-label="Mobile Primary Navigation"
                className="px-6 pt-6 pb-8 space-y-1"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOverlay({
                      path: pathname,
                      kind: "mobile",
                      view: "who-we-are",
                    })
                  }
                  className="w-full flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-growth-lime border-b border-white/10 transition-colors text-left min-h-14 cursor-pointer"
                >
                  <span>Who we are</span>
                  <ChevronRight
                    className="w-6 h-6 stroke-[2.25] text-growth-lime"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setOverlay({
                      path: pathname,
                      kind: "mobile",
                      view: "solutions",
                    })
                  }
                  className="w-full flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-growth-lime border-b border-white/10 transition-colors text-left min-h-14 cursor-pointer"
                >
                  <span>Solutions</span>
                  <ChevronRight
                    className="w-6 h-6 stroke-[2.25] text-growth-lime"
                    aria-hidden="true"
                  />
                </button>

                <Link
                  href="/sustainability"
                  onClick={closeAll}
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-growth-lime border-b border-white/10 transition-colors min-h-14"
                >
                  <span>Sustainability</span>
                  <ChevronRight
                    className="w-6 h-6 stroke-[2.25] text-white/80"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/projects"
                  onClick={closeAll}
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-white hover:text-growth-lime border-b border-white/10 transition-colors min-h-14"
                >
                  <span>Projects</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="flex items-center justify-between py-4 text-[20px] font-heading font-bold text-growth-lime hover:text-white transition-colors min-h-14"
                >
                  <span>Contact us</span>
                </Link>
              </nav>
            )}

            {mobileView === "who-we-are" && (
              <div className="px-6 pt-6 pb-8">
                <Link
                  href="/who-we-are"
                  onClick={closeAll}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-growth-lime mb-4 min-h-11"
                >
                  <span>About XII Energy</span>
                  <ArrowUpRight
                    className="w-4 h-4 stroke-[2.25]"
                    aria-hidden="true"
                  />
                </Link>

                <div className="divide-y divide-white/10">
                  {WHO_WE_ARE_NAV.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      onClick={closeAll}
                      className="flex items-start gap-3.5 py-3.5 group min-h-14"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-forest/70 to-abyssal border border-energy-green/35 text-growth-lime flex items-center justify-center shrink-0 mt-0.5">
                        {getWhoWeAreIcon(entry.id)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-heading font-bold text-[16px] text-white group-hover:text-growth-lime">
                          {entry.title}
                        </div>
                        <p className="text-[13px] text-metallic mt-0.5">
                          {entry.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {mobileView === "solutions" && (
              <div className="px-6 pt-6 pb-8">
                <Link
                  href="/solutions"
                  onClick={closeAll}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-growth-lime mb-4 min-h-11"
                >
                  <span>Solutions Overview</span>
                  <ArrowUpRight
                    className="w-4 h-4 stroke-[2.25]"
                    aria-hidden="true"
                  />
                </Link>

                <div className="divide-y divide-white/10">
                  {SOLUTIONS_NAV.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      onClick={closeAll}
                      className="flex items-start gap-3.5 py-3.5 group min-h-14"
                    >
                      <div className="w-10 h-10 rounded-[13px] bg-linear-to-br from-forest/70 to-abyssal border border-energy-green/35 text-growth-lime flex items-center justify-center shrink-0 mt-0.5">
                        {getSolutionIcon(sol.slug)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-growth-lime">
                            {sol.code} &bull; {sol.domain}
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 stroke-[2.25] text-white/50 group-hover:text-growth-lime"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="font-heading font-bold text-[16px] text-white group-hover:text-growth-lime mt-0.5">
                          {sol.title}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-6 border-t border-white/10 bg-footer">
            <Link
              href="/contact"
              onClick={closeAll}
              className="w-full inline-flex items-center justify-center gap-2 bg-xii-green hover:bg-eng-green text-white font-semibold text-[15px] py-3.5 rounded-xs transition-colors min-h-12"
            >
              <span>Submit an Enquiry</span>
              <ArrowUpRight
                className="w-5 h-5 stroke-[2.25]"
                aria-hidden="true"
              />
            </Link>
            <p className="font-mono text-[11px] text-metallic text-center mt-3 tracking-wider">
              ENGINEERING CONFIDENCE. POWERING PROGRESS.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
