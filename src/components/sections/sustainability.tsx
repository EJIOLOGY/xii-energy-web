"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldAlert, Leaf, Award, Users, ArrowUpRight } from "lucide-react";

const QHSE_COMMITMENTS = [
  {
    code: "01",
    title: "Health & Safety Governance",
    description:
      "Proactive hazard identification, job safety analysis (JSA), mandatory PPE enforcement, and continuous safety training across all field and yard operations.",
    icon: ShieldAlert,
  },
  {
    code: "02",
    title: "Environmental Responsibility",
    description:
      "Spill prevention protocols, responsible waste management, and environmental impact mitigation across onshore, coastal, and offshore work sites.",
    icon: Leaf,
  },
  {
    code: "03",
    title: "Quality Assurance & Regulatory Compliance",
    description:
      "Structured QHSE management systems aligned with Nigerian statutory energy regulations, industry codes, and documented audit trails.",
    icon: Award,
  },
  {
    code: "04",
    title: "Host Community & Local Content",
    description:
      "Transparent stakeholder engagement, Nigerian technical workforce development, and responsible socio-economic participation in host communities.",
    icon: Users,
  },
];

export function Sustainability() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-labelledby="sustainability-heading"
      className="border-t border-[#E5E9EB] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Editorial Positioning + Field Photography (5 Cols) */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#13753C] uppercase">
              05 / Safety &amp; Sustainability
            </p>
            <h2
              id="sustainability-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#20282D] sm:text-4xl"
            >
              Disciplined QHSE culture protecting people, assets, and
              environments.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#68737A]">
              Every engineering, marine, fabrication, and energy supply
              operation at XII Energy and Resources Limited is governed by
              documented Quality, Health, Safety, and Environmental
              controls—measured, reviewed, and continuously improved.
            </p>

            <div className="mt-7">
              <Link
                href="/sustainability"
                className="inline-flex items-center gap-2 bg-[#13753C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2C8548]"
              >
                <span>View QHSE &amp; Sustainability Policy</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Field Visual Frame with Resilient Fallback */}
            <div
              className="relative mt-10 h-64 w-full overflow-hidden border border-[#E5E9EB] bg-[#14221C] sm:h-72"
              style={{
                background:
                  "linear-gradient(135deg, #14221C 0%, #183B4B 55%, #13753C 100%)",
              }}
            >
              {!imgError && (
                <Image
                  src="/images/sections/safety-field.jpg"
                  alt="XII Energy field engineers conducting safety and quality inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  onError={() => setImgError(true)}
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-[#14221C]/85 via-[#14221C]/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 border-l-2 border-[#B9D56A] pl-3.5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#B9D56A] uppercase">
                  Operational Mandate
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Stop-Work Authority empowered across every project site and
                  vessel.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Exposed 1px Structural Grid (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px border border-[#E5E9EB] bg-[#E5E9EB] sm:grid-cols-2">
              {QHSE_COMMITMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    className="flex flex-col justify-between bg-[#F7F9F7] p-7 transition-colors hover:bg-white sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#68737A]">
                          QHSE / {item.code}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center border border-[#E5E9EB] bg-white text-[#13753C]">
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </div>
                      </div>

                      <h3 className="mt-6 font-heading text-lg font-bold text-[#20282D]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#68737A]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 h-0.5 w-10 bg-[#13753C]" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
