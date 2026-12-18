import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How ezhil.tech handles the details you send through the contact form, under India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6  page-top pb-28 space-y-6 text-white/75 text-base leading-relaxed ">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <h1 className="display d2">Privacy Policy</h1>
        <p className="text-sm font-mono text-white/75">Last updated: 17 December 2026</p>
      </header>

      <section className="space-y-2">
        <h2 className="display d4">1. Who runs this site</h2>
        <p>
          This portfolio website (<strong className="text-white">https://ezhil.tech</strong>) is operated by{" "}
          <strong className="text-white">Ezhilarasan M (Ezhil)</strong>, a developer based in Sivakasi, Tamil Nadu, India.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">2. What is collected</h2>
        <p>
          As little as possible is collected, in line with India&apos;s <strong className="text-white">Digital Personal Data Protection (DPDP) Act, 2023</strong>. You can read every page without giving any details. Personal data is collected only when you send the form on{" "}
          <Link href="/contact" className="text-violet-300 underline">
            /contact
          </Link>
          :
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Name, Email Address, Subject, Message, and Preferred Contact Method (required solely to respond).</li>
          <li>Optional Phone Number (only if you choose to share it for phone/WhatsApp follow-up).</li>
          <li>Optional UTM campaign tags (`utm_source`, `utm_medium`, `utm_campaign`) stored temporarily in session storage to understand referral sources.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">3. What it is used for</h2>
        <p>
          The form can be sent only after you tick the consent box yourself. Your message is used only to reply to you about a job, an internship or a project. It is never sold or shared for advertising. It is kept while we are in touch, and deleted when you ask.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">4. Services used</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-white">Google Firebase Hosting &amp; Cloud Firestore:</strong> Serves the site and stores the messages sent through the form.</li>
          <li><strong className="text-white">Cloudflare and Google AI:</strong> Questions you type to the AI assistant, the role check or &quot;Tidy my message&quot; pass through Cloudflare to Google&apos;s AI service, which writes the answer. This site does not store your chats.</li>
          <li><strong className="text-white">Web3Forms:</strong> Sends a copy of your message to Ezhilarasan by email.</li>
          <li><strong className="text-white">Consent-Gated Firebase Analytics:</strong> Loads only if you allow it on the banner or in{" "}
            <Link href="/cookies" className="text-violet-300 underline">Cookie Settings</Link>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="display d4">5. Your rights</h2>
        <p>
          Under the DPDP Act, you have the right to access, correct, update, or request erasure of your personal data, or withdraw consent at any time. To exercise these rights or raise a privacy grievance, contact the designated Grievance Officer:
        </p>
        <div className="p-4 rounded-xl border border-white/10 bg-slate-950/50 space-y-1 text-sm">
          <p><strong className="text-white">Grievance Officer:</strong> Ezhilarasan M</p>
          <p><strong className="text-white">Email:</strong> <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">rcbezhil18@gmail.com</a></p>
          <p><strong className="text-white">Location:</strong> Sivakasi, Tamil Nadu, India</p>
        </div>
      </section>
    </article>
  );
}
