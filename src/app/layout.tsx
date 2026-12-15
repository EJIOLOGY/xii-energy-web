import type { Metadata, Viewport } from "next";
import { Manrope, Inter, IBM_Plex_Mono } from "next/font/google";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  SITE_CONFIG,
  getActiveSocials,
  getVerifiedOffices,
  getVerifiedPhones,
  getVerifiedEmail,
} from "@/data/site-config";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14221C",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
};

function buildOrganizationJsonLd() {
  const socials = getActiveSocials().map((s) => s.href);
  const offices = getVerifiedOffices();
  const phones = getVerifiedPhones().map((p) => p.value);
  const email = getVerifiedEmail();

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/logos/XII-Energy-Logo-Colour-Transparent.png`,
    foundingDate: "2019-10-16",
    description: SITE_CONFIG.description,
  };

  if (socials.length > 0) {
    data.sameAs = socials;
  }

  if (email || phones.length > 0) {
    data.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(email ? { email } : {}),
      ...(phones.length > 0 ? { telephone: phones[0] } : {}),
    };
  }

  if (offices.length > 0) {
    data.location = offices.map((office) => ({
      "@type": "Place",
      name: office.label,
      address: office.address,
    }));
  }

  return data;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" data-type="service">
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <SiteFooter />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
