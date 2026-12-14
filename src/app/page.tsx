import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Solutions } from "@/components/sections/solutions";
import { FeaturedProjects } from "@/components/sections/projects";
import { OperationalExcellence } from "@/components/sections/operational-excellence";
import { Sustainability } from "@/components/sections/sustainability";
import { TrustPartnerships } from "@/components/sections/trust-partnerships";
import { Leadership } from "@/components/sections/leadership";
import { ContactCta } from "@/components/sections/contact-cta";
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
