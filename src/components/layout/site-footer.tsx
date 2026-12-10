"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Plus, ChevronDown } from "lucide-react";

const LOGO_SRC = "/logos/XII-Energy-Logo-Colour-Transparent.png";

const QUICK_LINKS = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "Solutions Overview", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Sustainability & HSE", href: "/sustainability" },
  { label: "Leadership", href: "/who-we-are#leadership" },
  { label: "Contact Us", href: "/contact" },
];

// Leave href blank ("") until live social profile URLs are ready
const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "",
    icon: (
      <svg
        className="w-[17px] h-[17px] fill-[#1877F2]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "",
    icon: (
      <svg
        className="w-[17px] h-[17px] fill-[#E4405F]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "",
    icon: (
      <svg
        className="w-[15px] h-[15px] fill-white"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "",
    icon: (
      <svg
        className="w-[17px] h-[17px] fill-[#0A66C2]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "",
    icon: (
      <svg
        className="w-[18px] h-[18px] fill-[#FF0000]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

export function SiteFooter() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative w-full bg-[#112019] text-white overflow-hidden"
    >
      <h2 id="footer-heading" className="sr-only">
        XII Energy and Resources Limited Footer
      </h2>

      {/* Top Signature Energy Flow Hairline */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[3px] w-full bg-linear-to-r from-[#13753C] via-[#78A94C] to-[#B9D56A]"
      />

      {/* Renaissance-Style Atmospheric Topographic Contour Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(24,58,39,0.55)_0%,rgba(17,32,25,0.96)_72%,#0E1B15_100%)]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14]"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-120 90C180 -20 440 210 740 120C1040 30 1240 190 1560 90"
            stroke="#2C8548"
            strokeWidth="2.5"
          />
          <path
            d="M-120 190C200 80 460 310 760 220C1060 130 1260 290 1560 190"
            stroke="#13753C"
            strokeWidth="2.5"
          />
          <path
            d="M-120 300C220 190 480 420 780 330C1080 240 1280 400 1560 300"
            stroke="#2C8548"
            strokeWidth="2.5"
          />
          <path
            d="M-120 410C240 300 500 530 800 440C1100 350 1300 510 1560 410"
            stroke="#13753C"
            strokeWidth="2.5"
          />
          <path
            d="M-120 520C260 410 520 640 820 550C1120 460 1320 620 1560 520"
            stroke="#2C8548"
            strokeWidth="2.5"
          />
          <ellipse
            cx="720"
            cy="300"
            rx="420"
            ry="200"
            stroke="#2C8548"
            strokeWidth="2"
          />
          <ellipse
            cx="720"
            cy="300"
            rx="290"
            ry="135"
            stroke="#13753C"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 sm:pt-14 lg:pt-16 pb-8 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-start">
          {/* =========================================================
              BRAND IDENTITY, STATEMENT & SOCIALS
              (order-1 on Mobile, lg:order-2 Center Column)
             ========================================================= */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center text-center px-1 sm:px-6 pb-9 lg:pb-0">
            <Link
              href="/"
              aria-label="XII Energy and Resources Limited Home"
              className="group inline-flex flex-col items-center focus:outline-none"
            >
              {!logoFailed ? (
                <Image
                  src={LOGO_SRC}
                  alt="XII Energy and Resources Limited"
                  width={352}
                  height={124}
                  quality={100}
                  onError={() => setLogoFailed(true)}
                  className="h-14 sm:h-16 lg:h-[68px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <span className="font-heading font-extrabold text-[26px] sm:text-[32px] leading-none tracking-[0.04em] text-[#78A94C]">
                    XII ENERGY
                  </span>
                  <span className="mt-1 font-mono text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-white/90">
                    AND RESOURCES LIMITED
                  </span>
                </div>
              )}

              <span className="mt-3 font-mono text-[11px] sm:text-[11.5px] font-medium tracking-[0.08em] text-[#B9D56A]">
                Engineering Confidence. Powering Progress.
              </span>
            </Link>

            <p className="mt-4 sm:mt-5 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#E5E9EB]/90 max-w-[500px]">
              XII Energy and Resources Limited is an integrated African energy,
              engineering, and infrastructure company delivering EPC, Offshore
              Engineering, Power Infrastructure, Marine &amp; Logistics,
              Inspection, Fabrication, and Petroleum Supply across Nigeria and
              West Africa.
            </p>

            {/* Social Media Strip */}
            <div className="mt-7 sm:mt-8">
              <p className="font-heading font-bold text-[13.5px] sm:text-[14px] text-white mb-3.5 sm:mb-4">
                Follow Us on Social Media
              </p>
              <div className="flex items-center justify-center gap-3.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href || "#"}
                    aria-label={social.name}
                    onClick={(e) => {
                      if (!social.href) e.preventDefault();
                    }}
                    target={social.href ? "_blank" : undefined}
                    rel={social.href ? "noopener noreferrer" : undefined}
                    className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.14] hover:border-[#78A94C]/50"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* =========================================================
              QUICK LINKS (Always Visible on Mobile & Desktop)
              (order-2 on Mobile, lg:order-1 Left Column)
             ========================================================= */}
          <div className="order-2 lg:order-1 lg:col-span-3 border-t border-white/12 lg:border-t-0 pt-6 pb-7 lg:py-0">
            <h3 className="font-heading font-bold text-[16px] lg:text-[17px] tracking-[-0.01em] text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 text-[13.5px] text-[#E5E9EB]/90 hover:text-[#B9D56A] transition-colors"
                  >
                    <Plus className="w-3 h-3 stroke-[2.5] text-[#78A94C] transition-transform duration-200 group-hover:rotate-90" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =========================================================
              GET IN TOUCH (PORT HARCOURT & LAGOS)
              (order-3 Accordion on Mobile, lg:order-3 Right Column)
             ========================================================= */}
          <div className="order-3 lg:order-3 lg:col-span-3 border-y border-white/12 lg:border-y-0">
            {/* Mobile Accordion Trigger */}
            <button
              type="button"
              onClick={() => setContactOpen((prev) => !prev)}
              aria-expanded={contactOpen}
              className="w-full py-4 flex items-center justify-between text-left lg:hidden cursor-pointer"
            >
              <span className="font-heading font-bold text-[15.5px] text-white">
                Get in touch
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#E5E9EB]/80 transition-transform duration-200 ${
                  contactOpen ? "rotate-180 text-[#B9D56A]" : ""
                }`}
              />
            </button>

            {/* Desktop Static Heading */}
            <h3 className="hidden lg:block font-heading font-bold text-[17px] tracking-[-0.01em] text-white mb-4">
              Get in touch
            </h3>

            {/* Contact Details (Collapsible on Mobile, Always Visible on Desktop) */}
            <div
              className={`${
                contactOpen ? "block pb-5" : "hidden"
              } lg:block space-y-4`}
            >
              {/* Head Office — Port Harcourt */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#78A94C] stroke-[2]" />
                <div className="text-[13px] leading-[1.55] text-[#E5E9EB]/90">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9D56A] mb-0.5">
                    Head Office — Port Harcourt
                  </span>
                  1A Evo Crescent, G.R.A Phase 2, Port Harcourt, Rivers State,
                  Nigeria.
                </div>
              </div>

              {/* Lagos Office */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#78A94C] stroke-[2]" />
                <div className="text-[13px] leading-[1.55] text-[#E5E9EB]/90">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9D56A] mb-0.5">
                    Lagos Office
                  </span>
                  3rd Floor, Fortune Towers, No. 27/29, Adeyemo Alakija Street,
                  Victoria Island, Lagos, Nigeria.
                </div>
              </div>

              {/* Direct Email & Phone Lines */}
              <div className="pt-2 space-y-2.5">
                <a
                  href="mailto:info@xiienergy.com"
                  className="flex items-center gap-3 text-[13px] text-[#E5E9EB]/90 hover:text-[#B9D56A] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#78A94C] stroke-[2]" />
                  <span>info@xiienergy.com</span>
                </a>

                <div className="flex items-start gap-3 text-[13px] text-[#E5E9EB]/90">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#78A94C] stroke-[2]" />
                  <div className="flex flex-col space-y-1">
                    <a
                      href="tel:+2348039155744"
                      className="hover:text-[#B9D56A] transition-colors"
                    >
                      +234 (0) 803 915 5744
                    </a>
                    <a
                      href="tel:+2348023332818"
                      className="hover:text-[#B9D56A] transition-colors"
                    >
                      +234 (0) 802 333 2818
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          DARKENED BOTTOM LEGAL & COPYRIGHT BAR
         ========================================================= */}
      <div className="relative z-10 bg-[#0A140F]/85">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-4 lg:py-5 flex flex-col-reverse lg:flex-row items-center justify-between gap-4 text-[12px] text-[#E5E9EB]/80 text-center lg:text-left">
          <p>
            &copy; {new Date().getFullYear()} XII Energy and Resources Limited.
            All rights reserved.
          </p>

          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-6 font-medium text-white lg:font-normal lg:text-[#E5E9EB]/80"
          >
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-[#B9D56A] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
