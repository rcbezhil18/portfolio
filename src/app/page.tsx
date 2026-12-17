import type { Metadata } from "next";
import HomeClient from "@/components/views/HomeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildPageMetadata, buildProfileJsonLd, HOME_FAQS } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ezhilarasan M (Ezhil) | Full-Stack Developer in Tamil Nadu",
  description:
    "Ezhilarasan M (Ezhil) is a full-stack developer from Sivakasi, Tamil Nadu. See his live React, Next.js and Firebase projects, his resume and contact details.",
  path: "/",
  type: "profile",
  keywords: ["Ezhil portfolio", "Ezhilarasan portfolio", "Full Stack Developer Tamil Nadu", "Full Stack Developer Sivakasi"],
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
      <JsonLd data={buildProfileJsonLd("/", "Ezhilarasan M (Ezhil), full-stack developer")} />
      <JsonLd data={HOME_FAQ_JSON_LD} />
      <HomeClient />
    </>
  );
}
