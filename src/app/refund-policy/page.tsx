import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "Freelance software consulting cancellation and milestone refund policy for engagements initiated via ezhil.tech.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 text-white/75 text-xs sm:text-sm leading-relaxed font-light">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Refund Policy", path: "/refund-policy" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-violet-400">
          Commercial Transparency
        </p>
        <h1 className="text-2xl sm:text-4xl font-black text-white">
          Service Cancellation &amp; Refund Policy
        </h1>
        <p className="text-xs font-mono text-white/75">Last updated: 2026-12-14</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">1. Free Informational Portfolio</h2>
        <p>
          <strong className="text-white">https://ezhil.tech</strong> is an informational software engineering portfolio and does not collect automated online payments or subscriptions directly through the website. All case studies, technical articles, and resume downloads are provided free of charge.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">2. Freelance &amp; Consulting Engagements</h2>
        <p>
          For custom web development, applied AI, or consulting work agreed separately in writing with <strong className="text-white">Ezhilarasan M</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-white">Before Work Starts:</strong> Cancellations requested within 48 hours of an advance deposit and prior to kickoff/architecture delivery qualify for a 100% refund of the unearned deposit.</li>
          <li><strong className="text-white">Milestone-Based Progress:</strong> Completed, reviewed, and delivered project milestones (code commits, staging deploys, or approved designs) are non-refundable once delivered; any remaining unstarted milestone balance is refundable upon written cancellation.</li>
          <li><strong className="text-white">Timeline &amp; Method:</strong> Approved refunds are processed within 7 business days back to the original payment method.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">3. Requesting Support or Clarification</h2>
        <p>
          To request cancellation, milestone review, or billing clarification, email{" "}
          <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">
            rcbezhil18@gmail.com
          </a>{" "}
          or reach out via{" "}
          <Link href="/contact" className="text-violet-300 underline">/contact</Link>.
        </p>
      </section>
    </article>
  );
}
