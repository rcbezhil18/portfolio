import type { Metadata } from "next";
import ContactClient from "@/components/views/ContactClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hire Ezhilarasan M, Full-Stack Developer",
  description:
    "Contact Ezhilarasan M (Ezhil), a full-stack developer in Sivakasi, Tamil Nadu, for jobs, internships or a website. Email, WhatsApp or the contact form.",
  path: "/contact",
  keywords: ["Hire full stack developer Tamil Nadu", "Freelance web developer Sivakasi"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactClient />
    </>
  );
}
