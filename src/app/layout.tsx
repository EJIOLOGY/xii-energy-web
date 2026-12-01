import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "XII Energy & Resources Limited",
    template: "%s | XII Energy",
  },
  description:
    "Engineering, Procurement & Construction, Offshore Engineering, Marine Operations, Power Infrastructure, Inspection Services, and Energy Solutions across Nigeria and Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#20282D] antialiased">
        {children}
      </body>
    </html>
  );
}
