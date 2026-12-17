import type { Metadata } from "next";

export const SITE_URL = "https://ezhil.tech";
export const OWNER_NAME = "Ezhilarasan M";
export const OWNER_DISPLAY = "Ezhilarasan M (Ezhil)";
export const DEFAULT_OG_IMAGE = "/og-cover.jpg";

/** Cuts a description at the end of a word, not in the middle of one. */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "")}…`;
}

/** The layout adds the name after short titles. Titles that are long, or already have the name, stay as they are. */
const pageTitle = (title: string) => (title.length > 36 || title.includes("Ezhilarasan") ? { absolute: title } : title);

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
    title: pageTitle(title),
    description,
    keywords: ["Ezhilarasan M", "Ezhil", "Ezhilarasan", "Full Stack Developer", ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Ezhilarasan M (Ezhil)",
      locale: "en_IN",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title}, ${OWNER_DISPLAY}`,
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

/** Shown on the home page, and given to search engines word for word. */
export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: "Who is Ezhilarasan M (Ezhil)?",
    answer:
      "Ezhilarasan M, also known as Ezhil, is a full-stack developer from Sivakasi, Tamil Nadu, India. He is in the third year of B.E. Computer Science and Engineering at Ramco Institute of Technology, Rajapalayam (2024 to 2028), with a CGPA of 7.57.",
  },
  {
    question: "What has Ezhil built?",
    answer:
      "Five live websites for clients: Alamaari Interiors, Annapoorna Mithai, Crackers Falls, RBK Agencies and Amirtham. He also built ExamSeat during his internship at AJ Solutions, the course feedback system FACES, the sign language app Signify, and Medflix, which won first prize at the RIT Project Expo 2026.",
  },
  {
    question: "Which technologies does he work with?",
    answer:
      "React, Next.js, TypeScript and Tailwind CSS for the screens. Node.js, Express, Firebase and PostgreSQL behind them. Gemini, MediaPipe and Scikit-Learn for AI features. He also writes Java, Python, C and SQL.",
  },
  {
    question: "Which certificates does he have?",
    answer:
      "Programming in Java (83%) and Data Structures and Algorithms using Java (78%) from NPTEL, AI and ML using Python (92%) from IITM Pravartak, and SQL (Advanced) and Problem Solving (Intermediate) from HackerRank. He also has course certificates from Duke University, Google, Cisco and MongoDB.",
  },
  {
    question: "How can I hire or contact Ezhil?",
    answer:
      "Email rcbezhil18@gmail.com, send a WhatsApp message to +91 87542 63278, or use the contact page. He is open to software engineering roles, internships and freelance work, on site or remote.",
  },
];

const DATES = { dateModified: "2026-12-17T20:30:00+05:30" };

/** Tells search engines that this page is about one person, and who that is. */
export function buildProfileJsonLd(path: string, name: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}${path}#profile`,
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    name,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
    ...DATES,
  };
}
