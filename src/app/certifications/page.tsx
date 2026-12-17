import type { Metadata } from "next";
import CertificationsClient from "@/components/views/CertificationsClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { CURATED_CERTIFICATES } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Certificates",
  description:
    "Certificates of Ezhilarasan M (Ezhil) from NPTEL, IITM Pravartak, HackerRank, Duke University, Cisco, Google and MongoDB, with the originals and verify links.",
  path: "/certifications",
  keywords: ["NPTEL Java", "HackerRank SQL", "SWAYAM Plus"],
});

const CREDENTIALS_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Ezhilarasan M",
  hasCredential: CURATED_CERTIFICATES.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
    url: c.verifyUrl ?? `${SITE_URL}${c.downloadUrl}`,
  })),
};

export default function CertificationsPage() {
  return (
    <>
      <JsonLd data={CREDENTIALS_JSON_LD} />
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
