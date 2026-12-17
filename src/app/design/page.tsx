import type { Metadata } from "next";
import DesignClient from "@/components/views/DesignClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";

export const metadata: Metadata = buildPageMetadata({
  title: "Website and app design by Ezhilarasan M",
  description:
    "Nine live websites and apps designed by Ezhilarasan M (Ezhil), with the screens, colours and lettering of each, from Alamaari Interiors to RBK Agencies.",
  path: "/design",
  keywords: ["Website design Sivakasi", "Web design Tamil Nadu"],
});

const DESIGN_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Design Work by Ezhilarasan M (Ezhil)",
  url: `${SITE_URL}/design`,
  hasPart: CURATED_PROJECTS.map((p) => ({
    "@type": "CreativeWork",
    name: p.title.replace(" : ", ", "),
    url: `${SITE_URL}/projects/${p.id}`,
    creator: { "@id": `${SITE_URL}/#person` },
  })),
};

export default function DesignPage() {
  return (
    <>
      <JsonLd data={DESIGN_JSON_LD} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Design", path: "/design" },
        ])}
      />
      <DesignClient />
    </>
  );
}
