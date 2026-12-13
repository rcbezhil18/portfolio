export type LegalDocKind = "privacy" | "terms" | "cookies";

export interface LegalDocumentData {
  kind: LegalDocKind;
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export const LEGAL_DOCUMENTS: Record<LegalDocKind, LegalDocumentData> = {
  privacy: {
    kind: "privacy",
    eyebrow: "India Digital Personal Data Protection Act, 2023",
    title: "Privacy Policy & Data Protection",
    effectiveDate: "December 13, 2026",
    intro:
      "This portfolio website (ezhil.tech), operated by Ezhilarasan M, respects visitor privacy and collects minimal personal information exclusively with explicit consent.",
    sections: [
      {
        heading: "1. Data Fiduciaries & Scope",
        body: "Personal details (name, email, phone number, subject, and message) submitted through the Contact form are processed strictly to reply to career, internship, or software project enquiries.",
      },
      {
        heading: "2. Storage & Third-Party Processors",
        body: "Consented enquiry records are stored in Google Cloud Firestore (Firebase Spark Plan) under strict security rules blocking public reads. Optional email notification routing uses Web3Forms solely when triggered by form submission.",
      },
      {
        heading: "3. Consent, Withdrawal & Erasure Rights",
        body: "Consent checkboxes start unchecked by default. Data Principals may request inspection, correction, or complete deletion of any stored enquiry record anytime by emailing Grievance Officer Ezhilarasan M at rcbezhil18@gmail.com.",
      },
      {
        heading: "4. Security Safeguards",
        body: "Enquiries reject malformed or oversized input using Zod strict validation on the client and field-level Cloud Firestore Security Rules on the backend.",
      },
    ],
  },
  terms: {
    kind: "terms",
    eyebrow: "Website Terms & Attribution",
    title: "Terms of Use",
    effectiveDate: "December 13, 2026",
    intro:
      "By accessing ezhil.tech, you agree to respect project intellectual property, trademarked client brand previews, and acceptable use of public contact routes.",
    sections: [
      {
        heading: "1. Portfolio Content & Client Showcase",
        body: "Case studies, screenshots, and architectural summaries represent verified academic, hackathon, and client deliveries engineered by Ezhilarasan M. Client brand names remain property of their respective businesses.",
      },
      {
        heading: "2. Acceptable Use",
        body: "Automated scraping, brute-force authentication attempts against the /admin portal, or spam submissions through public contact forms are strictly prohibited.",
      },
      {
        heading: "3. Availability Disclaimer",
        body: "External client websites linked from Projects are hosted independently and may evolve over time.",
      },
    ],
  },
  cookies: {
    kind: "cookies",
    eyebrow: "Browser Storage & Analytics Consent",
    title: "Cookie & Local Storage Policy",
    effectiveDate: "December 13, 2026",
    intro:
      "ezhil.tech does not run third-party advertising trackers. Essential browser localStorage stores only your UI theme preference and consent choice.",
    sections: [
      {
        heading: "1. Essential Preference Storage",
        body: "Keys 'ezhil-theme-mode' (dark/light theme) and 'ezhil-cookie-consent' are saved locally in your browser so your preference persists across page transitions.",
      },
      {
        heading: "2. Consent-Gated Firebase Analytics",
        body: "Firebase Measurement (Google Analytics ID G-Y2QKK4XE9J) remains completely dormant unless you explicitly choose 'Accept All' in the cookie notice. Choosing 'Essential Only' leaves analytics disabled.",
      },
      {
        heading: "3. Updating Your Choice",
        body: "You can reset or revoke your analytics preference anytime using the button below or via the Cookie Preferences control in the site footer.",
      },
    ],
  },
};
