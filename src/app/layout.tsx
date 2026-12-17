import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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

const manrope = localFont({
  src: [
    {
      path: "../fonts/manrope-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/manrope-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "../fonts/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../fonts/ibm-plex-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/ibm-plex-mono-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09130E",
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
    logo: `${SITE_CONFIG.siteUrl}/logos/xii-logo.png`,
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
    <html lang="en" data-type="service" suppressHydrationWarning>
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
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
