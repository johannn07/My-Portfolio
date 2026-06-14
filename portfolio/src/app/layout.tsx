// src/app/layout.tsx
import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const SITE_URL = "https://johannbesanez.dev"; // ← update before deploy

export const metadata: Metadata = {
  title: {
    default: "Johan - Portfolio",
    template: "%s | Johan Besañez",
  },
  description:
    "IT student at CIT-U building full-stack web apps and games. Spring Boot, React, Kotlin, Godot. Based in Cebu, Philippines.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Johan - Portfolio",
    description:
      "IT student at CIT-U building full-stack web apps and games. Based in Cebu, Philippines.",
    url: SITE_URL,
    siteName: "Johan's Portfolio'",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png", // 1200×630 — create this
        width: 1200,
        height: 630,
        alt: "Johan Besañez — Full Stack & Game Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Johan — Full Stack & Game Developer",
    description:
      "IT student at CIT-U building full-stack web apps and games. Based in Cebu, Philippines.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}