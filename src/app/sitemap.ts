import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { getPublishedProjects } from "@/data/project";
import { LEGAL_DOCUMENTS } from "@/data/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const rootRoutes = [
    "",
    "/who-we-are",
    "/solutions",
    "/projects",
    "/sustainability",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const solutionRoutes = SOLUTION_PILLARS.map((pillar) => ({
    url: `${baseUrl}${pillar.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const projectRoutes = getPublishedProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const legalRoutes = Object.values(LEGAL_DOCUMENTS)
    .filter((doc) => doc.sections !== null)
    .map((doc) => ({
      url: `${baseUrl}/${doc.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));

  return [...rootRoutes, ...solutionRoutes, ...projectRoutes, ...legalRoutes];
}
