import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Plus, ArrowRight, ArrowUp } from "lucide-react";
import { FOOTER_QUICK_LINKS, FOOTER_LEGAL_LINKS } from "@/config/navigation";
import {
  SITE_CONFIG,
  getActiveSocials,
  getVerifiedEmail,
  getVerifiedOffices,
  getVerifiedPhones,
} from "@/data/site-config";
import { FooterContactAccordion } from "@/components/layout/footer-contact-accordion";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg
          className="w-4 h-4 fill-[#1877F2]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          className="w-4 h-4 fill-[#E4405F]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "X":
      return (
        <svg
          className="w-4 h-4 fill-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          className="w-4 h-4 fill-[#0A66C2]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg
          className="w-4 h-4 fill-[#FF0000]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SiteFooter() {
  const verifiedOffices = getVerifiedOffices();
  const verifiedPhones = getVerifiedPhones();
  const verifiedEmail = getVerifiedEmail();
  const activeSocials = getActiveSocials();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-labelledby="footer-heading"
      data-surface="dark"
      className="relative w-full surface-atmospheric-emerald text-white overflow-hidden"
    >
      <h2 id="footer-heading" className="sr-only">
        XII Energy and Resources Limited Footer
      </h2>

      {/* Top Signature Energy Flow Hairline */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[3px] w-full bg-linear-to-r from-xii-green via-energy-green to-growth-lime"
      />

      {/* Decorative Overlay: Architectural Grid & Precision Flow Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Subtle 48px coordinate grid, masked to fade away from content */}
        <div className="absolute inset-0 surface-atmospheric-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_85%_at_50%_0%,black_20%,transparent_100%)]" />

        {/* Left-to-Right Sweeping Energy Contours (Low-Contrast Hairlines) */}
        <svg
          className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_85%,transparent_100%)]"
          viewBox="0 0 1440 480"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="footer-line-a"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(13,122,56,0)" />
              <stop offset="22%" stopColor="rgba(28,148,72,0.22)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="78%" stopColor="rgba(28,148,72,0.22)" />
              <stop offset="100%" stopColor="rgba(13,122,56,0)" />
            </linearGradient>
            <linearGradient
              id="footer-line-b"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>

          {/* Primary Hairline Curves */}
          <path
            d="M-80 390 C 260 250, 520 430, 880 270 C 1140 155, 1310 195, 1520 90"
            stroke="url(#footer-line-a)"
            strokeWidth="1"
          />
          <path
            d="M-80 420 C 280 285, 560 455, 920 305 C 1180 195, 1340 230, 1520 135"
            stroke="url(#footer-line-b)"
            strokeWidth="0.75"
          />
          <path
            d="M-80 450 C 310 320, 600 480, 960 340 C 1210 245, 1360 265, 1520 180"
            stroke="url(#footer-line-a)"
            strokeWidth="0.75"
            strokeOpacity="0.6"
          />

          {/* Subtle Engineering Compass Arcs (Top Right Flank) */}
          <g stroke="rgba(255,255,255,0.045)" strokeWidth="0.75">
            <circle cx="1360" cy="40" r="180" />
            <circle cx="1360" cy="40" r="260" strokeDasharray="4 6" />
            <circle cx="1360" cy="40" r="340" strokeOpacity="0.5" />
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-14 lg:pt-16 pb-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
          {/* Center Column on Desktop / Top on Mobile: Brand Identity */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center text-center px-1 sm:px-8 pb-9 lg:pb-0">
            <Link
              href="/"
              aria-label="XII Energy and Resources Limited Home"
              className="group inline-flex flex-col items-center py-1"
            >
              <Image
                src="/logos/XII-Energy-Logo-White-Transparent.png"
                alt="XII Energy and Resources Limited"
                width={352}
                height={124}
                quality={85}
                className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="mt-3 font-mono text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.14em] text-growth-lime">
                {SITE_CONFIG.tagline}
              </span>
            </Link>

            <p className="mt-5 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-light-steel/90 max-w-[490px]">
              {SITE_CONFIG.description}
            </p>

            {/* Centered Accent Rule */}
            <div
              aria-hidden="true"
              className="mt-7 h-[2px] w-12 bg-growth-lime/85"
            />

            {/* Follow Us on Social Media */}
            {activeSocials.length > 0 && (
              <div className="mt-6">
                <p className="font-heading font-bold text-[11.5px] uppercase tracking-[0.16em] text-white/95 mb-4">
                  Follow Us on Social Media
                </p>
                <div className="flex items-center justify-center gap-3">
                  {activeSocials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={`${social.name} (opens in a new tab)`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/20 flex items-center justify-center hover:bg-white/[0.12] hover:border-growth-lime/70 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Left Column on Desktop: Quick Links */}
          <div className="order-2 lg:order-1 lg:col-span-3 border-t border-white/12 lg:border-t-0 lg:border-r lg:border-white/15 pt-6 pb-7 lg:py-1 lg:pr-8">
            <h3 className="flex items-center gap-3 font-heading font-bold text-[13px] uppercase tracking-[0.14em] text-white mb-5">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 shrink-0 bg-growth-lime"
              />
              <span>Quick Links</span>
            </h3>

            <ul className="space-y-1 lg:space-y-2">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group m-press-pill inline-flex items-center gap-3 text-[14px] text-light-steel/90 hover:text-growth-lime transition-colors min-h-11 py-1.5 lg:min-h-0 lg:py-1"
                  >
                    <Plus
                      className="w-3.5 h-3.5 stroke-[2.5] text-growth-lime transition-transform duration-200 group-hover:rotate-90"
                      aria-hidden="true"
                    />
                    <span className="link-underline link-underline-group pb-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column on Desktop: Get in Touch */}
          <div className="order-3 lg:order-3 lg:col-span-3 border-y border-white/12 lg:border-y-0 lg:border-l lg:border-white/15 lg:pl-8 lg:py-1">
            <FooterContactAccordion>
              <div className="divide-y divide-white/12">
                {verifiedOffices.map((office) => (
                  <div
                    key={office.id}
                    className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <MapPin
                      className="w-4 h-4 mt-1 shrink-0 text-growth-lime stroke-[2]"
                      aria-hidden="true"
                    />
                    <div className="text-[13px] leading-[1.5] text-light-steel/90">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-growth-lime mb-0.5">
                        {office.label}
                      </span>
                      {office.address}
                    </div>
                  </div>
                ))}
              </div>

              {(verifiedEmail || verifiedPhones.length > 0) && (
                <div className="pt-4 space-y-2.5">
                  {verifiedEmail && (
                    <a
                      href={`mailto:${verifiedEmail}`}
                      className="flex items-center gap-3 text-[13px] text-light-steel/90 hover:text-growth-lime transition-colors min-h-11 lg:min-h-0 lg:py-0.5"
                    >
                      <Mail
                        className="w-4 h-4 shrink-0 text-growth-lime stroke-[2]"
                        aria-hidden="true"
                      />
                      <span className="link-underline pb-0.5">
                        {verifiedEmail}
                      </span>
                    </a>
                  )}

                  {verifiedPhones.length > 0 && (
                    <div className="flex items-start gap-3 text-[13px] text-light-steel/90">
                      <Phone
                        className="w-4 h-4 mt-0.5 shrink-0 text-growth-lime stroke-[2]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        {verifiedPhones.map((phone) => (
                          <a
                            key={phone.value}
                            href={`tel:${phone.value.replace(/[^+\d]/g, "")}`}
                            className="hover:text-growth-lime transition-colors min-h-11 lg:min-h-0 inline-flex items-center"
                          >
                            <span className="link-underline pb-0.5">
                              {phone.value}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {verifiedOffices.length === 0 &&
                !verifiedEmail &&
                verifiedPhones.length === 0 && (
                  <div className="space-y-4">
                    <p className="text-[13.5px] leading-[1.6] text-light-steel/85">
                      Project, partnership, and corporate enquiries are routed
                      through our structured enquiry desk.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs bg-xii-green hover:bg-eng-green text-white text-[13.5px] font-semibold transition-colors min-h-11"
                    >
                      <span>Contact Our Team</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
            </FooterContactAccordion>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-legal-bar/90 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-4 lg:py-4.5 flex flex-col-reverse lg:flex-row items-center justify-between gap-4 text-[12.5px] text-light-steel/85 text-center lg:text-left">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex items-center gap-1"
            >
              <span className="h-3.5 w-1.5 -skew-x-20 bg-growth-lime" />
              <span className="h-3.5 w-1.5 -skew-x-20 bg-energy-green" />
            </span>
            <p>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-medium text-white lg:font-normal lg:text-light-steel/85"
            >
              {FOOTER_LEGAL_LINKS.map((item, idx) => (
                <div key={item.label} className="flex items-center gap-4">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      |
                    </span>
                  )}
                  <Link
                    href={item.href}
                    className="link-underline hover:text-growth-lime transition-colors py-1"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </nav>

            <a
              href="#top"
              aria-label="Back to top"
              className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-growth-lime/70 text-growth-lime transition-all duration-200 hover:-translate-y-0.5 hover:bg-growth-lime hover:text-abyssal"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
