import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing the use of ezhil.tech, intellectual property, and freelance software inquiry terms for Ezhilarasan M.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 text-white/75 text-xs sm:text-sm leading-relaxed font-light">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-violet-400">
          Legal Disclosures
        </p>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Terms &amp; Conditions</h1>
        <p className="text-xs font-mono text-white/75">Last updated: 2026-12-14</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">1. Acceptance of Terms</h2>
        <p>
          By accessing <strong className="text-white">https://ezhil.tech</strong>, you agree to these Terms &amp; Conditions and our{" "}
          <Link href="/privacy" className="text-violet-300 underline">Privacy Policy</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">2. Intellectual Property &amp; Case Studies</h2>
        <p>
          All original portfolio copy, design tokens, diagrams, technical articles, portraits, and brand assets on ezhil.tech belong to <strong className="text-white">Ezhilarasan M</strong>. Client trademarks and live project links shown in case studies belong to their respective owners and are displayed strictly as verified engineering work examples.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">3. Acceptable Use &amp; AI Assistant</h2>
        <p>
          You agree not to abuse, scrape aggressively, inject malicious payloads, or attempt unauthorized access to administrative endpoints (`/admin`) or AI Gateway APIs. AI assistant answers are informational summaries of verified portfolio records and do not constitute legally binding quotes or guarantees.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">4. Freelance &amp; Consulting Engagements</h2>
        <p>
          Submitting an inquiry via{" "}
          <Link href="/contact" className="text-violet-300 underline">/contact</Link> initiates a preliminary discussion only. Any software development project or consulting scope is governed by a mutually signed written proposal/agreement, alongside our{" "}
          <Link href="/refund-policy" className="text-violet-300 underline">Refund Policy</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">5. Governing Law</h2>
        <p>
          These terms are governed by the laws of India, with exclusive jurisdiction in Tamil Nadu, India. Contact{" "}
          <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">rcbezhil18@gmail.com</a> for questions.
        </p>
      </section>
    </article>
  );
}
