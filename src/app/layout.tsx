import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { ViewportProvider } from "@/lib/viewport";
import { AppShell } from "@/components/shared/AppShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://ezhil.tech"),
  title: {
    default: "Ezhilarasan M | Full Stack & AI Systems Engineer",
    template: "%s | Ezhilarasan M",
  },
  description:
    "Portfolio of Ezhilarasan M: Full Stack Engineer, IEEE Member, and Computer Science undergraduate shipping production client platforms, cross-platform apps, and applied AI systems.",
  keywords: [
    "Ezhilarasan M",
    "ezhil.tech",
    "Full Stack Engineer",
    "Next.js Firebase Developer",
    "Flutter Developer India",
    "Machine Learning Engineer",
    "Ramco Institute of Technology",
    "Software Engineering Intern",
  ],
  authors: [{ name: "Ezhilarasan M", url: "https://ezhil.tech" }],
  alternates: {
    canonical: "https://ezhil.tech",
  },
  openGraph: {
    title: "Ezhilarasan M | Full Stack & AI Systems Engineer",
    description:
      "Production client websites, enterprise Flutter + Node systems, and 17 engineering builds across web, mobile, QA, and ML.",
    url: "https://ezhil.tech",
    siteName: "Ezhilarasan M Portfolio",
    images: [
      {
        url: "/images/ezhilarasan-portrait.jpg",
        width: 800,
        height: 800,
        alt: "Ezhilarasan M portrait",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ezhilarasan M | Full Stack & AI Systems Engineer",
    description:
      "Shipping production web architectures, cross-platform apps, and applied AI tools.",
    images: ["/images/ezhilarasan-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="min-h-[100dvh] antialiased">
        <ViewportProvider>
          <AppShell>{children}</AppShell>
        </ViewportProvider>
      </body>
    </html>
  );
}
