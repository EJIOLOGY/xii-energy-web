import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Solutions } from "@/components/sections/solutions";
import { OperationalExcellence } from "@/components/sections/operational-excellence";
import { FeaturedProjects } from "@/components/sections/projects";
import { Sustainability } from "@/components/sections/sustainability";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Solutions />
      <div className="relative bg-[#e3ebe7]">
        <div
          data-surface="dark"
          className="relative surface-dark-authority text-white rounded-t-[28px] lg:rounded-t-[56px] overflow-hidden"
        >
          {/* Subtle top hairline shimmer inside the rounded curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none surface-hairline-top opacity-60"
          />

          <OperationalExcellence />
          <FeaturedProjects />
        </div>
      </div>
      <Sustainability />
      <ContactCta />
    </>
  );
}
