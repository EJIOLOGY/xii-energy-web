"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, ShieldCheck, MapPin } from "lucide-react";

type SectorFilter = "all" | "power" | "petroleum" | "epc" | "offshore";

interface ProjectItem {
  id: string;
  sector: Exclude<SectorFilter, "all">;
  sectorLabel: string;
  title: string;
  summary: string;
  region: string;
  attributionLabel: string;
  attributionValue: string;
  deliverables: string[];
  href: string;
  imageSrc: string;
  fallbackGradient: string;
}

const FILTER_TABS: { id: SectorFilter; label: string }[] = [
  { id: "all", label: "All Sectors" },
  { id: "power", label: "Power & Distribution" },
  { id: "petroleum", label: "Petroleum Supply & Haulage" },
  { id: "epc", label: "EPC & BTS Infrastructure" },
  { id: "offshore", label: "Offshore Engineering" },
];

// Grounded directly in XII Energy and Resources Limited Company Profile (RC 1624918)
const PROJECTS: ProjectItem[] = [
  {
    id: "power-transmission-distribution",
    sector: "power",
    sectorLabel: "Power Generation & Distribution",
    title:
      "Turnkey Mini-Grid, Substation & Underground Distribution Infrastructure",
    summary:
      "End-to-end planning, engineering, procurement, construction, and O&M of overhead and underground electrical distribution networks, mini-grids, and small-to-medium scale power generation facilities.",
    region: "South-West & Niger Delta, Nigeria",
    attributionLabel: "Technical Scope",
    attributionValue:
      "Concept-to-Commissioning & Generator Lube Supply (NIPCO PLC)",
    deliverables: [
      "Mini-Grid & Substation Engineering",
      "Overhead & Underground Distribution O&M",
      "NIPCO PLC Mono & Multi-Grade Generator Lubricants",
    ],
    href: "/solutions/power-generation-distribution",
    imageSrc: "/images/projects/power-substation.jpg",
    fallbackGradient:
      "linear-gradient(135deg, #112019 0%, #183B4B 55%, #13753C 100%)",
  },
  {
    id: "downstream-petroleum-haulage",
    sector: "petroleum",
    sectorLabel: "Petroleum Products Marketing & Supply",
    title:
      "Commercial Bulk Storage & Multi-Product Haulage Operations (PMS, AGO, DPK & LPFO)",
    summary:
      "Dedicated bulk tank storage and commercial-scale distribution of Premium Motor Spirit, Automotive Gas Oil, Dual Purpose Kerosene, and Low Pour Fuel Oil to retail stations and industrial facilities.",
    region: "South-West Geopolitical Zone, Nigeria",
    attributionLabel: "Supply Assurance",
    attributionValue: "Dedicated Bulk Tank Reserves & Commercial Fleet Haulage",
    deliverables: [
      "PMS, AGO, DPK & LPFO Bulk Supply",
      "High-Capacity Dedicated Storage Tanks",
      "Scheduled Commercial Station Haulage",
    ],
    href: "/solutions/petroleum-products-supply",
    imageSrc: "/images/projects/petroleum-haulage.jpg",
    fallbackGradient:
      "linear-gradient(135deg, #14221C 0%, #20282D 55%, #2C8548 100%)",
  },
  {
    id: "epc-bts-telecom-rollout",
    sector: "epc",
    sectorLabel: "EPC & Telecom Infrastructure",
    title:
      "BTS Transmission Equipment Supply, Installation & Oil/Power Construction Liaison",
    summary:
      "Multidisciplinary EPC execution, international and inland industrial procurement, and turnkey supply and installation of transmission equipment for Base Transceiver Station (BTS) sites.",
    region: "Lagos, Port Harcourt & Nationwide",
    attributionLabel: "Execution Model",
    attributionValue: "Integrated Inland & International Supply Chain Sourcing",
    deliverables: [
      "BTS Site Transmission Equipment Installation",
      "Oil, Gas & Power Construction Liaison",
      "Lead-Time Optimized Industrial Procurement",
    ],
    href: "/solutions/epc-services",
    imageSrc: "/images/projects/epc-bts.jpg",
    fallbackGradient:
      "linear-gradient(135deg, #0E1B15 0%, #183A27 60%, #78A94C 100%)",
  },
  {
    id: "offshore-pipeline-instrumentation",
    sector: "offshore",
    sectorLabel: "Offshore Engineering Services",
    title:
      "Offshore Pipeline Management, Metering & Multidisciplinary Structural Support",
    summary:
      "Deployment of specialized offshore engineering teams covering pipeline engineering, instrumentation and metering, process systems, mechanical/structural works, and electrical & electronics engineering.",
    region: "Port Harcourt & Offshore Field Regions",
    attributionLabel: "Disciplines",
    attributionValue:
      "Pipeline, Instrumentation, Process, Structural & Electrical",
    deliverables: [
      "Pipeline Engineering & Asset Management",
      "Instrumentation Engineering & Metering",
      "Mechanical, Structural & Process Engineering",
    ],
    href: "/solutions/offshore-engineering",
    imageSrc: "/images/projects/offshore-engineering.jpg",
    fallbackGradient:
      "linear-gradient(135deg, #10242B 0%, #14221C 58%, #13753C 100%)",
  },
];

function ProjectImage({
  src,
  alt,
  fallbackGradient,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  fallbackGradient: string;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        style={{ background: fallbackGradient }}
        className={`w-full h-full ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState<SectorFilter>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS.slice(0, 3)
      : PROJECTS.filter((item) => item.sector === activeFilter);

  const flagshipProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1, 3);

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="relative w-full bg-[#F7F9F8] text-[#112019] py-20 lg:py-28 border-t border-[#E2E8E5]"
    >
      <div className="max-w-340 mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#13753C]">
              TRACK RECORD &bull; FEATURED PROJECT EXPERIENCE
            </span>
            <h2
              id="featured-projects-heading"
              className="font-heading font-bold text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#112019] mt-3"
            >
              Proven Execution Across Critical Energy &amp; Industrial Assets.
            </h2>
          </div>

          <Link
            href="/projects"
            className="group self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 rounded-xs bg-[#112019] hover:bg-[#13753C] text-white text-[14px] font-semibold transition-colors"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.25] text-[#B9D56A] group-hover:text-white transition-colors" />
          </Link>
        </div>

        {/* Sector Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by sector"
          className="mt-8 lg:mt-10 flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`shrink-0 px-4 py-2 rounded-xs text-[13px] font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#13753C] text-white border-[#13753C] shadow-xs"
                    : "bg-white text-[#112019]/80 border-[#D8E1DC] hover:border-[#13753C] hover:text-[#13753C]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        {flagshipProject && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* LEFT ANCHOR (7 Cols on Desktop, Full Width when Single Sector Filtered) */}
            <article
              className={`group relative rounded-xs overflow-hidden bg-[#112019] text-white flex flex-col justify-end min-h-[460px] sm:min-h-[520px] shadow-[0_14px_38px_rgba(17,32,25,0.12)] ${
                secondaryProjects.length > 0
                  ? "lg:col-span-7"
                  : "lg:col-span-12"
              }`}
            >
              {/* Background Image + Scrim */}
              <div className="absolute inset-0 z-0">
                <ProjectImage
                  src={flagshipProject.imageSrc}
                  alt={flagshipProject.title}
                  fallbackGradient={flagshipProject.fallbackGradient}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-[#0B1510] via-[#0B1510]/70 to-[#0B1510]/15"
                />
              </div>

              {/* Card Content */}
              <div className="relative z-10 p-6 sm:p-9 lg:p-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#13753C]/90 border border-[#78A94C]/40">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B9D56A]">
                    {flagshipProject.sectorLabel}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-[24px] sm:text-[30px] leading-[1.18] tracking-[-0.015em] text-white mt-4 max-w-2xl">
                  <Link
                    href={flagshipProject.href}
                    className="hover:text-[#B9D56A] transition-colors"
                  >
                    {flagshipProject.title}
                  </Link>
                </h3>

                <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-white/85 mt-3 max-w-2xl">
                  {flagshipProject.summary}
                </p>

                {/* Scope Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {flagshipProject.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-xs bg-white/[0.08] border border-white/12 text-[12px] text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Footer Metadata & Action */}
                <div className="mt-7 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-white/80">
                    <MapPin className="w-3.5 h-3.5 text-[#B9D56A] shrink-0" />
                    <span>{flagshipProject.region}</span>
                  </div>

                  <Link
                    href={flagshipProject.href}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#B9D56A] hover:text-white transition-colors"
                  >
                    <span>Explore Technical Scope</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>

            {/* RIGHT STACK (5 Cols on Desktop) */}
            {secondaryProjects.length > 0 && (
              <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-7">
                {secondaryProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex-1 bg-white rounded-xs border border-[#DCE4DF] hover:border-[#13753C] transition-all duration-300 overflow-hidden flex flex-col shadow-[0_6px_24px_rgba(17,32,25,0.04)]"
                  >
                    {/* 16:9 Top Media Strip */}
                    <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#14221C]">
                      <ProjectImage
                        src={project.imageSrc}
                        alt={project.title}
                        fallbackGradient={project.fallbackGradient}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-[#0E1914]/70 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-xs bg-[#112019]/90 border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9D56A]">
                        {project.sectorLabel}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#112019]/60">
                          {project.region}
                        </div>

                        <h3 className="font-heading font-bold text-[19px] leading-[1.28] tracking-[-0.01em] text-[#112019] group-hover:text-[#13753C] transition-colors mt-1.5">
                          <Link href={project.href}>{project.title}</Link>
                        </h3>

                        <p className="text-[13.5px] leading-[1.6] text-[#112019]/75 mt-2.5 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E8EEEA] flex items-center justify-between gap-3">
                        <div className="text-[12px] text-[#112019]/70 truncate">
                          <span className="font-semibold text-[#112019]">
                            {project.attributionLabel}:
                          </span>{" "}
                          {project.attributionValue}
                        </div>

                        <Link
                          href={project.href}
                          className="shrink-0 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#13753C] hover:text-[#112019] transition-colors"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bottom Credibility Strip (Grounded in Company Profile) */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 bg-white border border-[#DCE4DF] rounded-xs divide-y md:divide-y-0 md:divide-x divide-[#DCE4DF]">
          <div className="p-5 sm:p-6 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#13753C] shrink-0 mt-0.5 stroke-[2.2]" />
            <div>
              <div className="font-heading font-bold text-[15px] text-[#112019]">
                QHSE &amp; Environmental Compliance
              </div>
              <p className="text-[13px] text-[#112019]/70 mt-0.5">
                Aligned with Nigerian Environmental Laws, UNEP Charter &amp;
                zero-injury workplace standards.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#13753C] shrink-0 mt-0.5 stroke-[2.2]" />
            <div>
              <div className="font-heading font-bold text-[15px] text-[#112019]">
                NIPCO PLC Strategic Alliance
              </div>
              <p className="text-[13px] text-[#112019]/70 mt-0.5">
                Rapid supply &amp; delivery of mono- to multi-grade lubricants
                plus bulk PMS, AGO, DPK &amp; LPFO reserves.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#13753C] shrink-0 mt-0.5 stroke-[2.2]" />
            <div>
              <div className="font-heading font-bold text-[15px] text-[#112019]">
                Port Harcourt &amp; Lagos Operations
              </div>
              <p className="text-[13px] text-[#112019]/70 mt-0.5">
                Incorporated RC 1624918, serving South-West &amp; Niger Delta
                oil, gas, power, and telecom assets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
