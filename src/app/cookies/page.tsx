import type { Metadata } from "next";
import CookiePreferencesControl from "@/components/views/CookiePreferencesControl";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "What ezhil.tech stores in your browser, and how to switch analytics on or off.",
  path: "/cookies",
});

export default function CookiesPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6  page-top pb-28 space-y-6 text-white/75 text-base leading-relaxed ">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookies" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <h1 className="display d2">Cookie Policy</h1>
        <p className="text-sm font-mono text-white/75">Last updated: 17 December 2026</p>
      </header>

      <section className="space-y-2">
        <h2 className="display d4">1. Always on</h2>
        <p>
          The site remembers a few things in your own browser so that it works the way you left it:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><code className="text-violet-300">ezhil-theme</code> (localStorage): Remembers the light or dark theme.</li>
          <li><code className="text-violet-300">ezhil-cookie-consent</code> (localStorage): Remembers your answer about analytics.</li>
          <li><code className="text-violet-300">ezhil-utm-attribution</code> (sessionStorage): Remembers which link brought you here, until you close the tab.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">2. Analytics, only if you agree</h2>
        <p>
          Optional <strong className="text-white">Firebase Analytics</strong> is <strong className="text-white">disabled by default</strong> and loads only if you press <strong className="text-white">Accept Analytics</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="display d4">3. Your choice</h2>
        <CookiePreferencesControl />
      </section>
    </article>
  );
}
