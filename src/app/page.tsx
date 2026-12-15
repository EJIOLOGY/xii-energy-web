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
      <OperationalExcellence />
      <FeaturedProjects />
      <Sustainability />
      <ContactCta />
    </>
  );
}
