import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy (India DPDP Act 2023)",
  description:
    "Privacy Policy and India Digital Personal Data Protection (DPDP) Act 2023 disclosures for ezhil.tech operated by Ezhilarasan M.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6 text-white/75 text-xs sm:text-sm leading-relaxed font-light">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />

      <header className="space-y-2 border-b border-white/10 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-violet-400">
          Legal &amp; India DPDP Act Compliance
        </p>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Privacy Policy</h1>
        <p className="text-xs font-mono text-white/75">Last updated: 2026-12-14</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">1. Data Fiduciary &amp; Identity</h2>
        <p>
          This portfolio website (<strong className="text-white">https://ezhil.tech</strong>) is operated by{" "}
          <strong className="text-white">Ezhilarasan M (Ezhil)</strong>, an independent Full-Stack &amp; Applied AI Software Engineer based in Sivakasi, Tamil Nadu, India.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">2. Personal Data Collected &amp; Data Minimization</h2>
        <p>
          We follow strict data minimization principles under India&apos;s <strong className="text-white">Digital Personal Data Protection (DPDP) Act, 2023</strong>. Browsing portfolio pages requires zero registration or personal details. Personal data is collected only when you voluntarily submit the inquiry form on{" "}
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
        <h2 className="text-base sm:text-lg font-bold text-white">3. Purpose, Affirmative Consent &amp; Retention</h2>
        <p>
          Every form submission requires your explicit, unchecked-by-default affirmative consent checkbox. Inquiry records are used strictly to communicate about software engineering opportunities, internships, or project engagements—never sold or shared for third-party advertising. Records are retained only for active correspondence and deleted upon request.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">4. Infrastructure &amp; Sub-Processors</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong className="text-white">Google Firebase Hosting &amp; Cloud Firestore:</strong> Static CDN delivery and schema-validated encrypted enquiry storage.</li>
          <li><strong className="text-white">Cloudflare Workers AI Gateway:</strong> Processes optional AI assistant queries and role-fit analysis without storing personal visitor chat logs.</li>
          <li><strong className="text-white">Web3Forms:</strong> Optional transactional email notification relay for submitted contact messages.</li>
          <li><strong className="text-white">Consent-Gated Firebase Analytics:</strong> Loaded strictly after explicit cookie consent on the banner or{" "}
            <Link href="/cookies" className="text-violet-300 underline">Cookie Settings</Link>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-white">5. Your Rights &amp; Grievance Officer</h2>
        <p>
          Under the DPDP Act, you have the right to access, correct, update, or request erasure of your personal data, or withdraw consent at any time. To exercise these rights or raise a privacy grievance, contact the designated Grievance Officer:
        </p>
        <div className="p-4 rounded-xl border border-white/10 bg-slate-950/50 space-y-1 text-xs">
          <p><strong className="text-white">Grievance Officer:</strong> Ezhilarasan M</p>
          <p><strong className="text-white">Email:</strong> <a href="mailto:rcbezhil18@gmail.com" className="text-violet-300 underline">rcbezhil18@gmail.com</a></p>
          <p><strong className="text-white">Location:</strong> Sivakasi, Tamil Nadu, India</p>
        </div>
      </section>
    </article>
  );
}
