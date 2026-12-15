import type { Metadata } from "next";
import HomeClient from "@/components/views/HomeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildPageMetadata, HOME_FAQS } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ezhilarasan M (Ezhil) | Full-Stack, Cloud & Applied AI Engineer",
  description:
    "Official portfolio of Ezhilarasan M (Ezhil) on ezhil.tech — B.E. CSE '28 student at RIT, AJ Solutions intern, Next.js, Firebase, PostgreSQL & Applied AI Engineer.",
  path: "/",
  type: "profile",
  keywords: [
    "Ezhil portfolio",
    "Ezhilarasan portfolio",
    "Ezhilarasan M ezhil.tech",
    "Full Stack Developer Tamil Nadu",
  ],
});

const HOME_FAQ_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={HOME_FAQ_JSON_LD} />
      <HomeClient />
    </>
  );
}
