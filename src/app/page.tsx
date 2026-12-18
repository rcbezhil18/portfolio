import type { Metadata } from "next";
import HomeClient from "@/components/views/HomeClient";
import JsonLd from "@/components/ui/JsonLd";
import { buildPageMetadata, buildProfileJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ezhilarasan M (Ezhil) | Full-Stack Developer in Tamil Nadu",
  description:
    "Ezhilarasan M (Ezhil) is a full-stack developer from Sivakasi, Tamil Nadu. See the websites and software he has built, his resume and how to reach him.",
  path: "/",
  type: "profile",
  keywords: ["Ezhil portfolio", "Ezhilarasan portfolio", "Full Stack Developer Tamil Nadu"],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildProfileJsonLd("/", "Ezhilarasan M (Ezhil)")} />
      <HomeClient />
    </>
  );
}
