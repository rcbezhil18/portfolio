import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description:
    "The terms for using ezhil.tech, the portfolio of Ezhilarasan M.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6  page-top pb-28 space-y-6 text-white/75 text-base leading-relaxed ">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <h1 className="display d2">Terms &amp; Conditions</h1>
        <p className="text-sm font-mono text-white/75">Last updated: 17 December 2026</p>
      </header>

      <section className="space-y-2">
        <h2 className="display d4">1. Acceptance of Terms</h2>
        <p>
          By accessing <strong className="text-white">https://ezhil.tech</strong>, you agree to these Terms &amp; Conditions and our{" "}
          <Link href="/privacy" className="text-violet-300 underline">Privacy Policy</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">2. Who owns what</h2>
        <p>
          The text, design, drawings and photographs on ezhil.tech belong to <strong className="text-white">Ezhilarasan M</strong>. The names, logos and websites of other businesses shown here belong to their owners, and appear only as examples of work done.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">3. Fair use and the AI assistant</h2>
        <p>
          Please do not attack this site, overload it, or try to open its private areas. The AI assistant gives general information from this site. Its answers are not a quote, an offer or a promise.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">4. Freelance work</h2>
        <p>
          Submitting an inquiry via{" "}
          <Link href="/contact" className="text-violet-300 underline">/contact</Link> only starts a conversation. Any paid work is covered by a written agreement that both sides accept, together with the{" "}
          <Link href="/refund-policy" className="text-violet-300 underline">Refund Policy</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">5. Governing Law</h2>
        <p>
          These terms are governed by the laws of India, with exclusive jurisdiction in Tamil Nadu, India. Contact{" "}
          <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">rcbezhil18@gmail.com</a> for questions.
        </p>
      </section>
    </article>
  );
}
