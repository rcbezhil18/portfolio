import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund and Cancellation Policy",
  description:
    "Refund and cancellation terms for freelance work agreed with Ezhilarasan M.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6  page-top pb-28 space-y-6 text-white/75 text-base leading-relaxed ">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Refund Policy", path: "/refund-policy" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <h1 className="display d2">
          Service Cancellation &amp; Refund Policy
        </h1>
        <p className="text-sm font-mono text-white/75">Last updated: 17 December 2026</p>
      </header>

      <section className="space-y-2">
        <h2 className="display d4">1. This website</h2>
        <p>
          <strong className="text-white">https://ezhil.tech</strong> is a personal portfolio. It does not take payments, and everything on it, including the resume, is free to read.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">2. Freelance work</h2>
        <p>
          For website or software work agreed in writing with <strong className="text-white">Ezhilarasan M</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-white">Before work starts:</strong> If you cancel within 48 hours of paying an advance, and before work has started, the advance is refunded in full.</li>
          <li><strong className="text-white">Once work has started:</strong> Stages that are finished and delivered are not refunded. Money paid for stages that have not started is refunded when you cancel in writing.</li>
          <li><strong className="text-white">When and how:</strong> Refunds are sent within 7 business days, to the account the payment came from.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">3. Questions</h2>
        <p>
          To cancel, or to ask about a bill, email{" "}
          <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">
            rcbezhil18@gmail.com
          </a>{" "}
          or write through{" "}
          <Link href="/contact" className="text-violet-300 underline">/contact</Link>.
        </p>
      </section>
    </article>
  );
}
