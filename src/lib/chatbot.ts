import { CURATED_CERTIFICATES, CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { GENERAL_RESUME } from "@/data/general-resume";
import { visualOf } from "@/data/project-visuals";

export interface ChatbotRouteLink {
  label: string;
  href: string;
}

/** What the chat shows under an answer. */
export type ChatCard =
  | { kind: "project"; id: string }
  | { kind: "projects" | "certificates" | "skills" | "contact" | "resume" | "education" | "about" };

export interface ChatbotResponse {
  message: string;
  /** Shorter words for when the card already shows the rest. */
  short?: string;
  card?: ChatCard;
  /** Good news: the host throws his arms up. */
  cheer?: boolean;
  suggestedPrompts?: string[];
  routeLink?: ChatbotRouteLink;
}

interface IntentPattern {
  keywords: string[];
  response: string;
  short?: string;
  card?: ChatCard;
  cheer?: boolean;
  prompts: string[];
  routeLink?: ChatbotRouteLink;
}

/** In the chat a tool is named by what it does, not by the company behind it. */
export const toolName = (tool: string) =>
  ({ "Gemini Vision OCR": "Prescription scanning", "Gemini Flash": "AI summaries", "Gemini API": "AI features" })[tool] ?? tool;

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
  response: `**${visualOf(p).name}** (${site(p.liveUrl)}), ${p.timeline}.\n\n${p.description}\n\nBuilt with ${p.techStack.map(toolName).join(", ")}.`,
  short: p.description,
  card: { kind: "project", id: p.id },
  cheer: p.id === "medflix",
  prompts: ["Show me his other projects", "What can he do?", "How do I contact him?"],
  routeLink: { label: `Open ${visualOf(p).name}`, href: `/projects/${p.id}` },
}));

const intents: IntentPattern[] = [
  ...projectIntents,
  {
    keywords: ["who are you", "what is your name", "chatbot name"],
    response: "I am the assistant on **ezhil.tech**. I answer from the same projects, certificates and resume that you can read on this site.",
    prompts: ["Who is Ezhil?", "Show me his projects", "How do I contact him?"],
  },
  {
    keywords: ["who is ezhil", "who is ezhilarasan", "who is he", "about ezhil", "about ezhilarasan", "about him", "tell me about ezhil"],
    response:
      "**Ezhilarasan**, or Ezhil, is a developer from Sivakasi, Tamil Nadu, in his third year of Computer Science at Ramco Institute of Technology. He has built five real-time projects for businesses, all live, and his project Medflix won first prize at the RIT Project Expo 2026.",
    card: { kind: "about" },
    prompts: ["Show me his projects", "What can he do?", "Is he free to hire?"],
    routeLink: { label: "About Ezhilarasan", href: "/about" },
  },
  {
    keywords: ["project", "projects", "work", "works", "portfolio"],
    response: `These projects have their own page here:\n${CURATED_PROJECTS.map((p) => `- **${visualOf(p).name}**: ${visualOf(p).line}`).join("\n")}`,
    short: "These projects have their own page here. Choose one and I will tell you more.",
    card: { kind: "projects" },
    prompts: ["Tell me about Medflix", "Tell me about Signify", "What can he do?"],
    routeLink: { label: "See all projects", href: "/projects" },
  },
  {
    keywords: ["skills", "skill", "technical stack", "stack", "technologies", "frameworks", "tools", "languages", "programming", "what can he do", "good at"],
    response: GENERAL_RESUME.skills.map((g) => `- **${g.label}:** ${g.items.split(", ").map(toolName).join(", ")}`).join("\n"),
    short: "This is what Ezhil works with. The skills page shows which project uses what.",
    card: { kind: "skills" },
    prompts: ["Show me his projects", "Show me his certificates", "Is he free to hire?"],
    routeLink: { label: "See the skills page", href: "/skills" },
  },
  {
    keywords: ["certification", "certifications", "certificate", "certificates", "credentials", "nptel", "swayam", "hackerrank", "cisco", "mongodb", "aws", "celonis", "duke"],
    response: `Certificates:\n${CURATED_CERTIFICATES.map((c) => `- **${c.title}**, ${c.issuer}${c.scoreOrLevel ? ` (${c.scoreOrLevel})` : ""}`).join("\n")}`,
    short: `He has ${CURATED_CERTIFICATES.length} certificates. Open one to check it on the issuer's own site.`,
    card: { kind: "certificates" },
    prompts: ["What does he study?", "Show me his projects", "How do I contact him?"],
    routeLink: { label: "See the certificates", href: "/certifications" },
  },
  {
    keywords: ["cgpa", "gpa", "marks", "grade", "percentage", "leetcode"],
    response: "His marks are on the resume, which you can read here or download.",
    card: { kind: "resume" },
    prompts: ["What does he study?", "Show me his certificates"],
    routeLink: { label: "Open the resume", href: "/resume" },
  },
  {
    keywords: ["study", "studies", "studying", "college", "education", "degree", "rit", "what does he study"],
    response:
      "Ezhil is in the third year of **B.E. Computer Science and Engineering** at Ramco Institute of Technology, Rajapalayam. He graduates in 2028, and he is a student member of IEEE.",
    card: { kind: "education" },
    prompts: ["Show me his certificates", "Show me his projects", "Open his resume"],
    routeLink: { label: "See his education", href: "/education" },
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "location", "india", "tamil nadu", "hire", "hiring", "freelance", "available", "job", "reach"],
    response:
      "You can reach Ezhilarasan here:\n- **Email:** rcbezhil18@gmail.com\n- **WhatsApp or phone:** +91 87542 63278\n- **LinkedIn:** linkedin.com/in/ezhilarasan--m\n- **GitHub:** github.com/rcbezhil18\n\nHe is open to software engineering roles, internships and freelance work.",
    short: "Ezhil is open to software engineering roles, internships and freelance work. You can reach him right here.",
    card: { kind: "contact" },
    cheer: true,
    prompts: ["Open his resume", "Show me his projects"],
    routeLink: { label: "Open the contact page", href: "/contact" },
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    response: "You can read the resume on this site, print it, or download the PDF.",
    card: { kind: "resume" },
    prompts: ["Show me his projects", "How do I contact him?"],
    routeLink: { label: "Open the resume", href: "/resume" },
  },
  {
    keywords: ["thanks", "thank you", "thank u", "great", "super", "nice", "awesome", "nandri"],
    response: "Happy to help. Anything else you would like to know about Ezhil?",
    cheer: true,
    prompts: ["Show me his projects", "Is he free to hire?"],
  },
  {
    keywords: ["hi", "hello", "hey", "hola", "yo", "greetings", "vanakkam"],
    response: "Hello, and welcome to **ezhil.tech**. Ask me about Ezhil's projects, skills, certificates or studies.",
    cheer: true,
    prompts: ["Show me his projects", "What can he do?", "Show me his certificates", "How do I contact him?"],
  },
];

function matchesKeyword(query: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|\\W)${escaped}(?:$|\\W)`, "i").test(query);
}

const intentOf = (query: string) => {
  const q = query.toLowerCase().trim();
  return intents.find((intent) => intent.keywords.some((kw) => matchesKeyword(q, kw)));
};

export function getChatbotResponse(query: string): ChatbotResponse {
  const intent = intentOf(query);
  if (intent) {
    return {
      message: intent.response,
      short: intent.short,
      card: intent.card,
      cheer: intent.cheer,
      suggestedPrompts: intent.prompts,
      routeLink: intent.routeLink,
    };
  }

  return {
    message: "I do not have an answer for that. I can tell you about Ezhil's projects, skills, certificates, studies, or how to contact him.",
    suggestedPrompts: ["Show me his projects", "What can he do?", "Show me his certificates", "How do I contact him?"],
  };
}

const CARD_OF_PAGE: Record<string, ChatCard> = {
  "/projects": { kind: "projects" },
  "/skills": { kind: "skills" },
  "/certifications": { kind: "certificates" },
  "/education": { kind: "education" },
  "/contact": { kind: "contact" },
  "/resume": { kind: "resume" },
  "/about": { kind: "about" },
};

/** The card for an answer the AI service wrote: from the question, or else from the page it points to. */
export function cardFor(query: string, href?: string): Pick<ChatbotResponse, "card" | "cheer"> {
  const intent = intentOf(query);
  if (intent?.card || intent?.cheer) return { card: intent.card, cheer: intent.cheer };
  const id = /^\/projects\/([\w-]+)$/.exec(href ?? "")?.[1];
  if (id && CURATED_PROJECTS.some((p) => p.id === id)) return { card: { kind: "project", id } };
  return { card: href ? CARD_OF_PAGE[href] : undefined };
}
