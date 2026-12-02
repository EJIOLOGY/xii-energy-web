import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { navigation, solutions } from "@/config/navigation";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#14221C] text-[#F7F9F7] border-t border-white/10">
      {/* Top Industrial Depth™ Accent Bar */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(120deg, #13753C 0%, #2C8548 38%, #78A94C 72%, #B9D56A 100%)",
        }}
      />

      <div className="max-w-340 mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Column 1: Brand Identity & Positioning (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <Image
                src="/logos/xii-logo.svg"
                alt="XII Energy Logo"
                width={108}
                height={38}
                className="h-9 w-auto object-contain brightness-110"
              />
              <div className="border-l border-white/15 pl-3.5">
                <div className="font-heading font-extrabold text-[15px] tracking-tight text-white leading-none">
                  XII ENERGY
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#B8BEC2] uppercase mt-1">
                  &amp; Resources Limited
                </div>
              </div>
            </Link>

            <p className="text-[14px] text-[#B8BEC2] leading-relaxed max-w-sm">
              Engineering Confidence. Powering Progress. Delivering integrated
              EPC, Offshore Engineering, Marine Logistics, Power Infrastructure,
              Petroleum Supply, and Statutory Asset Integrity across Nigeria and
              West Africa.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#20282D] border border-white/10 rounded-xs font-mono text-[11px] text-[#B9D56A]">
              <ShieldCheck className="w-4 h-4 text-[#84B833]" />
              <span>ISO 9001 • ISO 14001 • ISO 45001 COMPLIANT</span>
            </div>
          </div>

          {/* Column 2: Core Capabilities / Solutions (4 cols) */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9D56A] mb-5">
              Solutions &amp; Capabilities
            </h3>
            <ul className="space-y-2.5">
              {solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[14px] text-[#B8BEC2] hover:text-white transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#78A94C]">
                      {item.code}
                    </span>
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 text-[#B9D56A] transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9D56A] mb-5">
              Corporate
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-[14px] text-[#B8BEC2] hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-[#B8BEC2] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Operational Hubs & Enquiries (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B9D56A] mb-5">
              Operations
            </h3>
            <div className="space-y-3 text-[13px] text-[#B8BEC2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#84B833] shrink-0 mt-0.5" />
                <span>Lagos • Port Harcourt • Abuja, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#84B833] shrink-0" />
                <a
                  href="mailto:info@xiienergy.com"
                  className="hover:text-white transition-colors"
                >
                  info@xiienergy.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#84B833] shrink-0" />
                <Link
                  href="/contact"
                  className="text-[#B9D56A] hover:underline font-medium"
                >
                  Project &amp; Tender Desk
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Governance Strip */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#68737A]">
          <p>
            © {currentYear} XII Energy and Resources Limited. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider">
            <Link
              href="/sustainability"
              className="hover:text-[#B8BEC2] transition-colors"
            >
              HSE &amp; Quality Policy
            </Link>
            <Link
              href="/who-we-are"
              className="hover:text-[#B8BEC2] transition-colors"
            >
              Corporate Governance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
