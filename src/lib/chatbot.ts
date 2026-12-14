interface ChatbotResponse {
  message: string;
  suggestedPrompts?: string[];
}

interface IntentPattern {
  keywords: string[];
  response: string;
  prompts: string[];
}

const intents: IntentPattern[] = [
  {
    keywords: ["hi", "hello", "hey", "hola", "yo", "greetings", "whats up"],
    response:
      "Hello! Welcome to **ezhil.tech**. I am Ezhilarasan M's digital assistant — ask me about his 7 flagship production projects, technical stack, verified certifications, or internship work.",
    prompts: ["Top projects?", "Technical skills", "Major certifications", "Contact Info"],
  },
  {
    keywords: ["who are you", "what is your name", "identify yourself", "chatbot name"],
    response:
      "I am Ezhil's portfolio assistant on ezhil.tech! I answer questions directly using his verified projects, proctored certifications, and skills synced with Cloud Firestore.",
    prompts: ["Top projects?", "View resume", "Contact Info"],
  },
  {
    keywords: ["project", "projects", "works", "alamaari", "medflix", "signify", "examseat", "annapoorna", "faces", "crackers"],
    response:
      "Ezhil currently highlights **7 flagship systems** across live commerce, internship, and Applied AI:\n- **Alamaari Interiors** (`alamaari02.web.app`): Next.js 16 + Firebase CMS (93 Mobile / 95+ Desktop)\n- **Medflix** (`medflix1.web.app`): 1st Prize RIT Project Expo 2026 — Gemini Vision OCR + Atomic Firestore + Razorpay\n- **Signify** (`xforce-sign.web.app`): Edge WASM MediaPipe (28.5 FPS) + Three.js 3D Avatar + 6-language TTS\n- **Annapoorna Mithai** (`annapoornamithai.in`): React 19 + Shopify GraphQL + WhatsApp CRM\n- **FACES** (`faces-001.web.app`): NAAC/NBA Governance + Gemini Flash + writeBatch counters\n- **ExamSeat**: AJ Solutions Internship — React, Node/Express, PostgreSQL & 3 PDFKit print engines\n- **Crackers Falls** (`crackersfalls.in`): 110+ SKU Wholesale Store + Three.js + POS billing",
    prompts: ["Technical skills", "Major certifications", "Go to Projects"],
  },
  {
    keywords: ["skills", "technical stack", "technologies", "frameworks", "tools", "languages", "programming"],
    response:
      "Ezhil's core capabilities span four primary tracks:\n- **Languages:** Java (NPTEL Elite Silver 83% + DSA 78%), TypeScript/JavaScript, Python (SWAYAM AI/ML 92%), SQL (HackerRank Advanced), C/C++\n- **Frontend & UI:** Next.js 16, React 19, Tailwind CSS v4, Framer Motion, Three.js, TanStack Start\n- **Backend & Databases:** Node.js/Express, Cloud Firestore & Security Rules, PostgreSQL (3NF), Shopify GraphQL\n- **AI, Cloud & QA:** Gemini Vision/Flash, MediaPipe WASM, Scikit-Learn, Playwright/Selenium, Git/Linux",
    prompts: ["Tell me about Medflix", "Show certifications", "Study status / CGPA"],
  },
  {
    keywords: ["certification", "certifications", "credentials", "nptel", "swayam", "hackerrank", "aws", "celonis", "duke"],
    response:
      "Ezhil holds **8 major verified credentials**:\n- **AI/ML using Python** — SWAYAM Plus / IITM Pravartak (92% Proctored, NCrF 4.5)\n- **Programming in Java** — NPTEL IIT Kharagpur (Elite Silver, 83%)\n- **DSA using Java** — NPTEL IIT Kharagpur (Elite, 78%)\n- **SQL (Advanced)** — HackerRank\n- **AWS GenAI Developer Prep**, **Duke Cloud Computing**, **Celonis Rising Star**, and **AJ Solutions Internship Certificate**.",
    prompts: ["Top projects?", "Study status / CGPA", "Contact Info"],
  },
  {
    keywords: ["study", "college", "cgpa", "gpa", "education", "degree", "rit", "internship", "aj solutions"],
    response:
      "Ezhil is pursuing **B.E. Computer Science & Engineering** at Ramco Institute of Technology (2024–2028) with a **7.57 CGPA**, completed a **Full-Stack Development Internship at AJ Solutions** (shipping ExamSeat on PostgreSQL), solved **222+ LeetCode challenges** (Top 4.86%), and holds **IEEE Member #102259844**.",
    prompts: ["Top projects?", "Technical skills", "View resume"],
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "location", "india", "tamil nadu", "hire"],
    response:
      "You can reach Ezhilarasan M from anywhere via **ezhil.tech**:\n- **Email:** mu8754263278@gmail.com\n- **WhatsApp / Phone:** +91 87542 63278\n- **GitHub:** github.com/rcbezhil18\n- **LinkedIn:** linkedin.com/in/ezhilarasan--m\n\nSubmitting the form on **/contact** logs straight to Cloud Firestore with an instant WhatsApp send button!",
    prompts: ["Top projects?", "Download Resume"],
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    response:
      "Visit **/resume** to print the clean A4 layout or download **Resume_Ezhilarasan_M.pdf** directly in one click.",
    prompts: ["Top projects?", "Contact Info"],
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
      };
    }
  }

  return {
    message: `I can share verified details about Ezhilarasan M's **7 flagship projects**, **8 major certifications**, **7.57 CGPA CSE '28 studies**, or **ezhil.tech** contact info. What would you like to explore?`,
    suggestedPrompts: ["Top projects?", "Technical skills", "Major certifications", "Contact Info"],
  };
}
