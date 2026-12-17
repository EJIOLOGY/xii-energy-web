import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Plus, ArrowRight } from "lucide-react";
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
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "X":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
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
      className="relative w-full bg-footer text-white overflow-hidden"
    >
      <h2 id="footer-heading" className="sr-only">
        XII Energy and Resources Limited Footer
      </h2>

      {/* Top Signature Energy Flow Hairline */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[3px] w-full bg-linear-to-r from-xii-green via-energy-green to-growth-lime"
      />

      {/* Atmospheric Topographic Contour Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(6,78,35,0.55)_0%,rgba(6,13,9,0.96)_72%,#040906_100%)]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14]"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-120 90C180 -20 440 210 740 120C1040 30 1240 190 1560 90"
            stroke="#1C9448"
            strokeWidth="2.5"
          />
          <path
            d="M-120 190C200 80 460 310 760 220C1060 130 1260 290 1560 190"
            stroke="#0D7A38"
            strokeWidth="2.5"
          />
          <path
            d="M-120 300C220 190 480 420 780 330C1080 240 1280 400 1560 300"
            stroke="#1C9448"
            strokeWidth="2.5"
          />
          <path
            d="M-120 410C240 300 500 530 800 440C1100 350 1300 510 1560 410"
            stroke="#0D7A38"
            strokeWidth="2.5"
          />
          <ellipse
            cx="720"
            cy="300"
            rx="420"
            ry="200"
            stroke="#1C9448"
            strokeWidth="2"
          />
          <ellipse
            cx="720"
            cy="300"
            rx="290"
            ry="135"
            stroke="#0D7A38"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-14 lg:pt-16 pb-8 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-start">
          {/* Center Column on Desktop / Top on Mobile: Brand Identity */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center text-center px-1 sm:px-6 pb-9 lg:pb-0">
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
                className="h-14 sm:h-16 lg:h-[68px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="mt-3 font-mono text-[11px] sm:text-[11.5px] font-medium tracking-[0.08em] text-growth-lime">
                {SITE_CONFIG.tagline}
              </span>
            </Link>

            <p className="mt-4 sm:mt-5 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-light-steel/90 max-w-[500px]">
              {SITE_CONFIG.description}
            </p>

            {/* Render social links only for non-empty verified URLs */}
            {activeSocials.length > 0 && (
              <div className="mt-7 sm:mt-8">
                <p className="font-heading font-bold text-[13.5px] sm:text-[14px] text-white mb-3.5 sm:mb-4">
                  Follow Us
                </p>
                <div className="flex items-center justify-center gap-3.5">
                  {activeSocials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={`${social.name} (opens in a new tab)`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-light-steel hover:text-growth-lime hover:bg-white/[0.14] hover:border-energy-green/50 transition-colors"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Left Column on Desktop: Always Visible Quick Links */}
          <div className="order-2 lg:order-1 lg:col-span-3 border-t border-white/12 lg:border-t-0 pt-6 pb-7 lg:py-0">
            <h3 className="font-heading font-bold text-[16px] lg:text-[17px] tracking-[-0.01em] text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-1.5">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 text-[14px] text-light-steel/90 hover:text-growth-lime transition-colors min-h-11 py-1.5"
                  >
                    <Plus
                      className="w-3.5 h-3.5 stroke-[2.5] text-energy-green transition-transform duration-200 group-hover:rotate-90"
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

          {/* Right Column on Desktop: Get in Touch (Verified Data Only) */}
          <div className="order-3 lg:order-3 lg:col-span-3 border-y border-white/12 lg:border-y-0">
            <FooterContactAccordion>
              {verifiedOffices.map((office) => (
                <div key={office.id} className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 mt-1 shrink-0 text-energy-green stroke-[2]"
                    aria-hidden="true"
                  />
                  <div className="text-[13px] leading-[1.55] text-light-steel/90">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-growth-lime mb-0.5">
                      {office.label}
                    </span>
                    {office.address}
                  </div>
                </div>
              ))}

              {(verifiedEmail || verifiedPhones.length > 0) && (
                <div className="pt-1 space-y-2.5">
                  {verifiedEmail && (
                    <a
                      href={`mailto:${verifiedEmail}`}
                      className="flex items-center gap-3 text-[13px] text-light-steel/90 hover:text-growth-lime transition-colors min-h-11"
                    >
                      <Mail
                        className="w-4 h-4 shrink-0 text-energy-green stroke-[2]"
                        aria-hidden="true"
                      />
                      <span className="link-underline pb-0.5">{verifiedEmail}</span>
                    </a>
                  )}

                  {verifiedPhones.length > 0 && (
                    <div className="flex items-start gap-3 text-[13px] text-light-steel/90">
                      <Phone
                        className="w-4 h-4 mt-2.5 shrink-0 text-energy-green stroke-[2]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col">
                        {verifiedPhones.map((phone) => (
                          <a
                            key={phone.value}
                            href={`tel:${phone.value.replace(/[^+\d]/g, "")}`}
                            className="hover:text-growth-lime transition-colors min-h-11 inline-flex items-center"
                          >
                            <span className="link-underline pb-0.5">{phone.value}</span>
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

      {/* Darkened Bottom Legal & Copyright Bar */}
      <div className="relative z-10 bg-legal-bar/85">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-4 lg:py-5 flex flex-col-reverse lg:flex-row items-center justify-between gap-4 text-[13px] text-light-steel/85 text-center lg:text-left">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-6 font-medium text-white lg:font-normal lg:text-light-steel/85"
          >
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="link-underline hover:text-growth-lime transition-colors py-2"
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
