import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";
import JsonLd from "@/components/ui/JsonLd";

const GLOBAL_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ezhil.tech/#person",
      name: "Ezhilarasan M",
      alternateName: ["Ezhil", "Ezhilarasan", "Ezhilarasan M", "ezhil.tech", "rcbezhil18"],
      givenName: "Ezhilarasan",
      familyName: "M",
      url: "https://ezhil.tech",
      mainEntityOfPage: "https://ezhil.tech",
      image: {
        "@type": "ImageObject",
        url: "https://ezhil.tech/logo-ezhil.png",
        width: 512,
        height: 512,
      },
      jobTitle: "Full-Stack Software Engineer & Applied AI Developer",
      description:
        "Ezhilarasan M (Ezhil) is a Computer Science & Engineering undergraduate (2024–2028, CGPA 7.57) at Ramco Institute of Technology and Full-Stack, Cloud & Applied AI Developer from Sivakasi, Tamil Nadu, India.",
      email: "mailto:rcbezhil18@gmail.com",
      telephone: "+91-87542-63278",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sivakasi",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Ramco Institute of Technology",
        sameAs: "https://www.ritrjpm.ac.in",
      },
      memberOf: {
        "@type": "Organization",
        name: "IEEE & IEEE Computer Society (Member #102259844)",
      },
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Firebase",
        "Cloud Firestore",
        "Backend & System Design",
        "Cloudflare Workers",
        "Applied Artificial Intelligence",
        "Gemini Multimodal AI",
        "MediaPipe WASM",
        "Java",
        "Python",
        "SQL",
      ],
      award: [
        "1st Prize — RIT Project Expo 2026 (Medflix)",
        "1st Prize — Cipher Carnival CTF",
      ],
      sameAs: [
        "https://github.com/rcbezhil18",
        "https://www.linkedin.com/in/ezhilarasan--m",
        "https://www.credly.com/badges/8ae844ef-6232-4ff3-8216-12f6f0220727",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ezhil.tech/#website",
      url: "https://ezhil.tech",
      name: "Ezhilarasan M (Ezhil) — ezhil.tech",
      description:
        "Official developer portfolio, production case studies, technical articles, verified credentials, and resume of Ezhilarasan M (Ezhil).",
      publisher: { "@id": "https://ezhil.tech/#person" },
      inLanguage: "en-US",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://ezhil.tech/projects?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://ezhil.tech/#profilepage",
      url: "https://ezhil.tech",
      name: "Ezhilarasan M (Ezhil) | Full-Stack, Cloud & Applied AI Engineer",
      isPartOf: { "@id": "https://ezhil.tech/#website" },
      about: { "@id": "https://ezhil.tech/#person" },
      mainEntity: { "@id": "https://ezhil.tech/#person" },
      dateCreated: "2025-01-15T09:00:00+05:30",
      dateModified: "2026-12-15T19:45:00+05:30",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ezhil.tech"),
  title: {
    default: "Ezhilarasan M (Ezhil) | Full-Stack, Cloud & Applied AI Engineer — ezhil.tech",
    template: "%s | Ezhilarasan M (Ezhil) — ezhil.tech",
  },
  description:
    "Official portfolio of Ezhilarasan M (Ezhil) on ezhil.tech — Full-Stack Developer, B.E. CSE '28 student at RIT, AJ Solutions intern, Next.js, Firebase, PostgreSQL & Applied AI systems.",
  keywords: [
    "Ezhil",
    "Ezhilarasan",
    "Ezhilarasan M",
    "ezhil.tech",
    "rcbezhil18",
    "Full Stack Developer",
    "Software Engineer",
    "Backend & System Design",
    "Next.js Developer",
    "React Developer India",
    "Firebase Developer",
    "PostgreSQL Developer",
    "Applied AI Engineer",
    "Ramco Institute of Technology",
    "Sivakasi Software Engineer",
    "Tamil Nadu Software Engineer",
  ],
  authors: [{ name: "Ezhilarasan M (Ezhil)", url: "https://ezhil.tech" }],
  creator: "Ezhilarasan M",
  publisher: "Ezhilarasan M",
  alternates: {
    canonical: "https://ezhil.tech",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon-144.png?v=2", sizes: "144x144", type: "image/png" },
      { url: "/icon-96.png?v=2", sizes: "96x96", type: "image/png" },
      { url: "/icon-48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico?v=2", sizes: "48x48 96x96 144x144 256x256", type: "image/x-icon" },
    ],
    shortcut: [{ url: "/favicon.ico?v=2" }],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Ezhilarasan M (Ezhil) | Full-Stack, Cloud & Applied AI Engineer",
    description:
      "Explore ezhil.tech — official portfolio of Ezhilarasan M (Ezhil): production Next.js & Shopify platforms, PostgreSQL & Cloud Firestore systems, and edge AI.",
    url: "https://ezhil.tech",
    siteName: "ezhil.tech",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ezhilarasan M (Ezhil) — Full-Stack, Cloud & Applied AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ezhilarasan M (Ezhil) | ezhil.tech",
    description:
      "Computer Science Engineering student & Full-Stack / Applied AI Developer from Tamil Nadu, India.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#02040a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth dark" suppressHydrationWarning>
      <head>
        <JsonLd data={GLOBAL_JSON_LD} />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
