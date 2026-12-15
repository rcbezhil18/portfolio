import type { Metadata } from "next";
import ContactClient from "@/components/views/ContactClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Hire Ezhilarasan M (Ezhil)",
  description:
    "Contact Ezhilarasan M (Ezhil) for software engineering roles, internships, or freelance web & AI builds via ezhil.tech, rcbezhil18@gmail.com, or +91 87542 63278.",
  path: "/contact",
  keywords: ["Hire Ezhilarasan M", "Contact Ezhil", "Freelance Full Stack Developer India"],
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
