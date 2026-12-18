import type { Metadata } from "next";
import ContactClient from "@/components/views/ContactClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_FAQS } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact or hire Ezhilarasan M (Ezhil)",
  description:
    "Contact Ezhilarasan M (Ezhil), a developer in Sivakasi, Tamil Nadu, about a job, an internship or a website. Email, WhatsApp or the contact form.",
  path: "/contact",
  keywords: ["Hire full stack developer Tamil Nadu", "Freelance web developer Sivakasi"],
});

const FAQ_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SITE_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={FAQ_JSON_LD} />
      <ContactClient />
    </>
  );
}
