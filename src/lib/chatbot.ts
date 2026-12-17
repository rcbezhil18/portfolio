import { CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { GENERAL_RESUME } from "@/data/general-resume";
import { visualOf } from "@/data/project-visuals";

export interface ChatbotRouteLink {
  label: string;
  href: string;
}

export interface ChatbotResponse {
  message: string;
  suggestedPrompts?: string[];
  routeLink?: ChatbotRouteLink;
}

interface IntentPattern {
  keywords: string[];
  response: string;
  prompts: string[];
  routeLink?: ChatbotRouteLink;
}

const site = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** One answer per project, taken from the same words as its page. */
const PROJECT_WORDS: Record<string, string[]> = {
  "alamaari-interiors": ["alamaari"],
  medflix: ["medflix", "pharmacy"],
  signify: ["signify", "sign language"],
  "annapoorna-mithai": ["annapoorna", "mithai"],
  "faces-analytics": ["faces"],
  "examseat-internship": ["examseat", "aj solutions", "internship", "intern"],
  "crackers-falls": ["crackers falls", "crackers"],
};
const projectIntents: IntentPattern[] = CURATED_PROJECTS.map((p) => ({
  keywords: PROJECT_WORDS[p.id] ?? [visualOf(p).name.toLowerCase()],
  response: `**${visualOf(p).name}** (${site(p.liveUrl)}), ${p.timeline}.\n\n${p.description}\n\nBuilt with ${p.techStack.join(", ")}.`,
  prompts: ["Top projects?", "Technical skills", "Contact Info"],
  routeLink: { label: `Open ${visualOf(p).name}`, href: `/projects/${p.id}` },
}));

const intents: IntentPattern[] = [
  ...projectIntents,
  {
    keywords: ["who are you", "what is your name", "chatbot name"],
    response: "I am the assistant on **ezhil.tech**. I answer from the same projects, certificates and resume that you can read on this site.",
    prompts: ["Who is Ezhil?", "Top projects?", "Contact Info"],
  },
  {
    keywords: ["who is ezhil", "who is ezhilarasan", "who is he", "about ezhil", "about ezhilarasan", "about him"],
    response:
      "**Ezhilarasan M (Ezhil)** is a full-stack developer from Sivakasi, Tamil Nadu, and a third-year Computer Science student at Ramco Institute of Technology. He has delivered five live client websites and won first prize at the RIT Project Expo 2026 with Medflix.",
    prompts: ["Top projects?", "Technical skills", "Contact Info"],
    routeLink: { label: "About Ezhilarasan", href: "/about" },
  },
  {
    keywords: ["project", "projects", "work", "works", "portfolio"],
    response: `These projects have their own page here:\n${CURATED_PROJECTS.map((p) => `- **${visualOf(p).name}**: ${visualOf(p).line}`).join("\n")}`,
    prompts: ["Tell me about Medflix", "Tell me about Signify", "Technical skills"],
    routeLink: { label: "See all projects", href: "/projects" },
  },
  {
    keywords: ["skills", "skill", "technical stack", "stack", "technologies", "frameworks", "tools", "languages", "programming"],
    response: GENERAL_RESUME.skills.map((g) => `- **${g.label}:** ${g.items}`).join("\n"),
    prompts: ["Top projects?", "Major certifications", "Contact Info"],
    routeLink: { label: "See the skills page", href: "/skills" },
  },
  {
    keywords: ["certification", "certifications", "certificate", "certificates", "credentials", "nptel", "swayam", "hackerrank", "cisco", "mongodb", "aws", "celonis", "duke"],
    response: `Certificates:\n${CURATED_CERTIFICATES.map((c) => `- **${c.title}**, ${c.issuer}${c.scoreOrLevel ? ` (${c.scoreOrLevel})` : ""}`).join("\n")}`,
    prompts: ["Top projects?", "Studies and CGPA", "Contact Info"],
    routeLink: { label: "See the certificates", href: "/certifications" },
  },
  {
    keywords: ["study", "studies", "studying", "college", "cgpa", "gpa", "education", "degree", "rit", "leetcode"],
    response:
      "Ezhil is in the third year of **B.E. Computer Science and Engineering** at Ramco Institute of Technology, Rajapalayam (2024 to 2028), with a CGPA of **7.57**. He has solved 222 problems on LeetCode and is a student member of IEEE.",
    prompts: ["Top projects?", "Technical skills", "View resume"],
    routeLink: { label: "See his education", href: "/education" },
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "location", "india", "tamil nadu", "hire", "freelance", "available"],
    response:
      "You can reach Ezhilarasan here:\n- **Email:** rcbezhil18@gmail.com\n- **WhatsApp or phone:** +91 87542 63278\n- **LinkedIn:** linkedin.com/in/ezhilarasan--m\n- **GitHub:** github.com/rcbezhil18\n\nHe is open to software engineering roles, internships and freelance work.",
    prompts: ["Top projects?", "View resume"],
    routeLink: { label: "Open the contact page", href: "/contact" },
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    response: "You can read the resume on this site, print it, or download the PDF.",
    prompts: ["Top projects?", "Contact Info"],
    routeLink: { label: "Open the resume", href: "/resume" },
  },
  {
    keywords: ["hi", "hello", "hey", "hola", "yo", "greetings", "vanakkam"],
    response: "Hello, and welcome to **ezhil.tech**. Ask me about Ezhil's projects, skills, certificates or studies.",
    prompts: ["Top projects?", "Technical skills", "Major certifications", "Contact Info"],
  },
];

function matchesKeyword(query: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|\\W)${escaped}(?:$|\\W)`, "i").test(query);
}

export function getChatbotResponse(query: string): ChatbotResponse {
  const q = query.toLowerCase().trim();

  for (const intent of intents) {
    if (intent.keywords.some((kw) => matchesKeyword(q, kw))) {
      return {
        message: intent.response,
        suggestedPrompts: intent.prompts,
        routeLink: intent.routeLink,
      };
    }
  }

  return {
    message: "I do not have an answer for that. I can tell you about Ezhil's projects, skills, certificates, studies, or how to contact him.",
    suggestedPrompts: ["Top projects?", "Technical skills", "Major certifications", "Contact Info"],
  };
}
