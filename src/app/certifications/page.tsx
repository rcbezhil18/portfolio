import type { Metadata } from "next";
import CertificationsClient from "@/components/views/CertificationsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { CURATED_CERTIFICATES } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications & Credentials | Ezhilarasan M (Ezhil)",
  description:
    "Verified certifications of Ezhilarasan M (Ezhil): SWAYAM IITM AI/ML 92%, NPTEL Java Elite Silver 83%, NPTEL DSA 78%, HackerRank SQL Advanced, Duke Cloud & AJ Solutions.",
  path: "/certifications",
  keywords: ["NPTEL", "SWAYAM Plus", "HackerRank SQL", "Duke Cloud", "Celonis", "AJ Solutions"],
});

export default function CertificationsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Certifications", path: "/certifications" },
        ])}
      />
      <CertificationsClient initialCerts={CURATED_CERTIFICATES} />
    </>
  );
}
