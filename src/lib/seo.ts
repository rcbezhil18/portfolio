import type { Metadata } from "next";

export const SITE_URL = "https://ezhil.tech";
export const OWNER_NAME = "Ezhilarasan M";
export const OWNER_DISPLAY = "Ezhilarasan M (Ezhil)";
export const DEFAULT_OG_IMAGE = "/og-image.png";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article" | "profile";
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  type = "website",
  image = DEFAULT_OG_IMAGE,
}: PageSeoInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: [
      "Ezhil",
      "Ezhilarasan",
      "Ezhilarasan M",
      "ezhil.tech",
      "Full Stack Developer",
      "Software Engineer",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "ezhil.tech",
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} — ${OWNER_DISPLAY}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: "Who is Ezhilarasan M (Ezhil)?",
    answer:
      "Ezhilarasan M, widely known as Ezhil, is a third-year B.E. Computer Science & Engineering student (2024–2028, 7.57 CGPA) at Ramco Institute of Technology in Tamil Nadu, India. He is a Full-Stack Developer and Applied AI Engineer who has shipped live client storefronts, completed a full-stack internship at AJ Solutions, and won 1st Prize at RIT Project Expo 2026.",
  },
  {
    question: "What live production projects and internships has Ezhil built?",
    answer:
      "During his Full-Stack Development Internship at AJ Solutions, Ezhil engineered ExamSeat on React, Node.js, Express, PostgreSQL (3NF), and PDFKit. He also delivered live commercial sites including Alamaari Interiors, Annapoorna Mithai, and Crackers Falls, alongside award-winning AI systems Medflix (1st Prize RIT Project Expo) and Signify (28.5 FPS MediaPipe WASM edge sign-language AI).",
  },
  {
    question: "What backend, cloud, and system design stack does ezhil.tech specialize in?",
    answer:
      "His production stack spans Next.js 16, React 19, TypeScript, Node.js/Express, PostgreSQL, Cloud Firestore, Firebase Auth & Hosting, Cloudflare Workers, and Shopify Storefront GraphQL. His systems apply sliding-window rate limiting, AbortController timeouts, jittered retries, circuit breakers, atomic transactions, strict CORS, Zod validation, and India DPDP Act privacy controls.",
  },
  {
    question: "What certifications and competitive programming benchmarks does Ezhilarasan hold?",
    answer:
      "Ezhilarasan holds verified credentials including SWAYAM Plus IITM Pravartak AI/ML using Python (92% proctored), NPTEL IIT Kharagpur Programming in Java (Elite Silver 83%) and DSA using Java (Elite 78%), HackerRank SQL (Advanced), Duke University Cloud Computing Foundations, and Celonis Process Intelligence Rising Star, plus 222+ LeetCode problems solved (Beats 94.2%).",
  },
  {
    question: "How can recruiters or freelance clients contact Ezhilarasan M?",
    answer:
      "Recruiters and clients can reach Ezhil directly via ezhil.tech/contact, email at rcbezhil18@gmail.com, or WhatsApp/phone at +91 87542 63278. His verified resume and PDF download are also available at ezhil.tech/resume.",
  },
];
