import type { Metadata } from "next";
import CookiePreferencesControl from "@/components/views/CookiePreferencesControl";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie & Storage Policy",
  description:
    "Cookie Policy and consent management for ezhil.tech: essential local storage vs consent-gated Firebase Analytics.",
  path: "/cookies",
});

export default function CookiesPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 text-white/75 text-xs sm:text-sm leading-relaxed font-light">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookies" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-violet-400">
          Cookie &amp; Browser Storage
        </p>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Cookie Policy</h1>
        <p className="text-xs font-mono text-white/75">Last updated: 2026-12-14</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">1. Essential Storage (Always Active)</h2>
        <p>
          To keep ezhil.tech fast and respect your theme and privacy settings without server roundtrips, we store strictly functional keys in browser storage:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><code className="text-violet-300">ezhil-theme</code> (localStorage): Remembers Light or Dark theme selection.</li>
          <li><code className="text-violet-300">ezhil-cookie-consent</code> (localStorage): Stores your Accept / Essential-Only analytics preference.</li>
          <li><code className="text-violet-300">ezhil-utm-attribution</code> (sessionStorage): Temporarily holds referral UTM query parameters during your visit until tab close.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">2. Consent-Gated Analytics</h2>
        <p>
          Optional <strong className="text-white">Firebase Analytics</strong> is <strong className="text-white">disabled by default</strong> and loads only if you explicitly click <strong className="text-white">Accept Analytics</strong>. All web fonts (`@fontsource`) and icons are self-hosted on ezhil.tech with zero external font-tracking beacons.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-white">3. Manage Your Consent</h2>
        <CookiePreferencesControl />
      </section>
    </article>
  );
}
