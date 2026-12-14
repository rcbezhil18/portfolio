import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://ezhil.tech"),
  title: "Ezhilarasan M | Full Stack Developer & Software Engineer — ezhil.tech",
  description:
    "Personal portfolio of Ezhilarasan M (ezhil.tech). Computer Science & Engineering student building full-stack platforms, cloud architectures, and applied AI systems.",
  keywords: [
    "ezhil.tech",
    "Ezhilarasan M",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "Firebase Developer",
    "React Developer India",
    "Tamil Nadu Software Engineer",
  ],
  authors: [{ name: "Ezhilarasan M" }],
  openGraph: {
    title: "Ezhilarasan M | Full Stack Developer & Software Engineer",
    description:
      "Explore ezhil.tech — production web platforms, PostgreSQL & Cloud Firestore systems, and applied AI solutions.",
    url: "https://ezhil.tech",
    siteName: "ezhil.tech",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ezhilarasan M | ezhil.tech",
    description: "Computer Science Engineering student & Full Stack Developer from Tamil Nadu, India.",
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
    <html lang="en" className="h-full scroll-smooth dark">
      <body className="min-h-screen flex flex-col antialiased bg-[#02040a] text-white">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
