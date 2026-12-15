#!/usr/bin/env node
/**
 * Route, redirect, internal-link, and in-page anchor verification script.
 * Usage: node scripts/verify-links.mjs [baseUrl]
 */

const baseUrl = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");

function decodeEntities(str) {
  return str
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function extractIds(html) {
  const ids = new Set();
  const idRegex = /\bid=["']([^"']+)["']/gi;
  let match;
  while ((match = idRegex.exec(html)) !== null) {
    ids.add(decodeEntities(match[1]));
  }
  return ids;
}

function extractInternalLinks(html) {
  const hrefs = [];
  const hrefRegex = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const raw = decodeEntities(match[1]);
    if (
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:")
    ) {
      if (raw.startsWith(baseUrl)) {
        hrefs.push(raw.slice(baseUrl.length) || "/");
      }
      continue;
    }
    hrefs.push(raw);
  }
  return hrefs;
}

async function main() {
  const errors = [];
  const pageCache = new Map();

  // 1. Check sitemap.xml and robots.txt
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (sitemapRes.status !== 200) {
    errors.push(`GET /sitemap.xml returned ${sitemapRes.status}`);
  }
  const sitemapXml = await sitemapRes.text();
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(/^https?:\/\/[^/]+/, ""),
  );

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  if (robotsRes.status !== 200) {
    errors.push(`GET /robots.txt returned ${robotsRes.status}`);
  }

  // 2. Seed required routes + placeholders + sitemap URLs
  const seedRoutes = new Set([
    "/",
    "/who-we-are",
    "/solutions",
    "/projects",
    "/sustainability",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    ...locs,
  ]);

  const queue = [...seedRoutes];
  const visited = new Set();

  while (queue.length > 0) {
    const route = queue.shift();
    const pathOnly = route.split("#")[0].split("?")[0] || "/";
    if (visited.has(pathOnly)) continue;
    visited.add(pathOnly);

    const res = await fetch(`${baseUrl}${pathOnly}`, { redirect: "manual" });
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location") || "";
      errors.push(
        `Unexpected redirect on seeded/linked route ${pathOnly} -> ${location}`,
      );
      continue;
    }
    if (res.status !== 200) {
      errors.push(`GET ${pathOnly} returned HTTP ${res.status}`);
      continue;
    }

    const html = await res.text();
    const ids = extractIds(html);
    const links = extractInternalLinks(html);
    pageCache.set(pathOnly, { ids, links });

    for (const href of links) {
      if (href === "#") {
        errors.push(`Bare '#' link found on ${pathOnly}`);
        continue;
      }
      if (href.startsWith("#")) {
        const targetId = href.slice(1);
        if (!ids.has(targetId)) {
          errors.push(`Missing in-page anchor #${targetId} on ${pathOnly}`);
        }
        continue;
      }
      const [hrefPath, hashPart] = href.split("#");
      const cleanPath = (hrefPath.split("?")[0] || "/") || "/";
      if (!visited.has(cleanPath)) {
        queue.push(cleanPath);
      }
      if (hashPart) {
        // Verify after full crawl
      }
    }
  }

  // 3. Verify all cross-page #anchor links
  for (const [sourcePath, { links }] of pageCache.entries()) {
    for (const href of links) {
      const [rawPath, hashPart] = href.split("#");
      if (!hashPart || !rawPath) continue;
      const targetPath = (rawPath.split("?")[0] || "/").replace(/\/$/, "") || "/";
      const target = pageCache.get(targetPath);
      if (!target) {
        errors.push(
          `Link ${href} on ${sourcePath} points to uncrawled path ${targetPath}`,
        );
      } else if (!target.ids.has(hashPart)) {
        errors.push(
          `Broken fragment link ${href} on ${sourcePath}: #${hashPart} not found on ${targetPath}`,
        );
      }
    }
  }

  // 4. Verify required legacy permanent redirects resolve cleanly to canonical routes
  const expectedRedirects = [
    ["/solutions/engineering-procurement-construction", "/solutions/epc-services"],
    ["/solutions/inspection-integrity-services", "/solutions/inspection-integrity"],
    ["/contact-us", "/contact"],
  ];

  for (const [src, dest] of expectedRedirects) {
    const res = await fetch(`${baseUrl}${src}`, { redirect: "manual" });
    const location = res.headers.get("location") || "";
    if (![301, 307, 308].includes(res.status) || !location.endsWith(dest)) {
      errors.push(
        `Redirect check failed for ${src}: expected permanent redirect to ${dest}, got ${res.status} -> ${location}`,
      );
    }
  }

  // 5. Verify unknown project slug returns 404
  const unknownProj = await fetch(`${baseUrl}/projects/non-existent-slug-check`);
  if (unknownProj.status !== 404) {
    errors.push(
      `Unknown slug /projects/non-existent-slug-check returned ${unknownProj.status}, expected 404`,
    );
  }

  console.log(`Checked ${visited.size} internal routes, ${locs.length} sitemap URLs.`);
  if (errors.length > 0) {
    console.error("FAILURES:");
    for (const err of errors) console.error(` - ${err}`);
    process.exit(1);
  }
  console.log("ALL ROUTES, REDIRECTS, AND ANCHORS PASSED (0 errors).");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
