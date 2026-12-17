import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";
import JsonLd from "@/components/ui/JsonLd";

const SITE_TITLE = "Ezhilarasan M (Ezhil) | Full-Stack Developer in Tamil Nadu";
const SITE_TEXT =
  "Ezhilarasan M (Ezhil) is a full-stack developer from Sivakasi, Tamil Nadu. See his live projects in React, Next.js, Firebase and PostgreSQL, his resume and contact details.";

/** One record of who the site is about. Every page points to it by `@id`. */
const GLOBAL_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ezhil.tech/#person",
      name: "Ezhilarasan M",
      alternateName: ["Ezhil", "Ezhilarasan"],
      url: "https://ezhil.tech",
      image: "https://ezhil.tech/images/ezhilarasan-portrait.jpg",
      jobTitle: "Full-Stack Developer",
      description:
        "Full-stack developer from Sivakasi, Tamil Nadu, India, and a third-year Computer Science and Engineering student at Ramco Institute of Technology.",
      email: "mailto:rcbezhil18@gmail.com",
      telephone: "+91-87542-63278",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sivakasi",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Ramco Institute of Technology",
        url: "https://www.ritrjpm.ac.in",
        address: { "@type": "PostalAddress", addressLocality: "Rajapalayam", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      },
      memberOf: [
        { "@type": "Organization", name: "IEEE" },
        { "@type": "Organization", name: "IEEE Computer Society" },
      ],
      knowsLanguage: ["ta", "en", "te"],
      knowsAbout: [
        "Full-stack web development",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Firebase",
        "PostgreSQL",
        "Java",
        "Python",
        "SQL",
        "Applied AI",
      ],
      award: ["First prize, RIT Project Expo 2026 (Medflix)", "First place, Cipher Carnival CTF 2026"],
      sameAs: ["https://www.linkedin.com/in/ezhilarasan--m", "https://github.com/rcbezhil18"],
    },
    {
      "@type": "WebSite",
      "@id": "https://ezhil.tech/#website",
      url: "https://ezhil.tech/",
      name: "Ezhilarasan M",
      alternateName: ["Ezhil", "ezhil.tech"],
      description: SITE_TEXT,
      author: { "@id": "https://ezhil.tech/#person" },
      publisher: { "@id": "https://ezhil.tech/#person" },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ezhil.tech"),
  title: {
    default: SITE_TITLE,
    template: "%s | Ezhilarasan M (Ezhil)",
  },
  description: SITE_TEXT,
  keywords: ["Ezhilarasan M", "Ezhil", "Ezhilarasan", "Full Stack Developer", "Full Stack Developer Tamil Nadu", "Full Stack Developer Sivakasi"],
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
    title: SITE_TITLE,
    description: SITE_TEXT,
    url: "https://ezhil.tech",
    siteName: "Ezhilarasan M (Ezhil)",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "Ezhilarasan M (Ezhil), full-stack developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_TEXT,
    images: ["/og-cover.jpg"],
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
  themeColor: "#08060d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <JsonLd data={GLOBAL_JSON_LD} />
        <link rel="preload" as="image" type="image/webp" href="/stage/pearl-l.webp" media="(min-width: 640px)" fetchPriority="high" />
        <link rel="preload" as="image" type="image/webp" href="/stage/pearl-s.webp" media="(max-width: 639px)" fetchPriority="high" />
        <noscript>
          <style>{`[data-preloader]{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
