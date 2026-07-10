import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: "Ezhilarasan M | Full Stack Developer & Software Engineer",
  description:
    "Personal website of Ezhilarasan M. Computer Science Engineering Student, Full Stack Developer, and Software Engineer specializing in React, Next.js, and Supabase.",
  keywords: [
    "Ezhilarasan M",
    "Ezhilarasan",
    "Full Stack Developer",
    "Software Engineer",
    "Computer Science Student",
    "Next.js Portfolio",
    "React Developer India",
    "Tamil Nadu Software Engineer"
  ],
  authors: [{ name: "Ezhilarasan M" }],
  openGraph: {
    title: "Ezhilarasan M | Full Stack Developer & Software Engineer",
    description:
      "Explore Ezhilarasan M's portfolio - high-performance Next.js systems, certificate generators, ML models, and custom software systems.",
    url: "https://ezhilarasan.dev",
    siteName: "Ezhilarasan M Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ezhilarasan M | Full Stack Developer",
    description: "Computer Science Engineering student & software developer from India.",
  },
  robots: {
    index: true,
    follow: true,
  }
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
