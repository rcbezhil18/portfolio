export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  gallery: string[];
  videoUrl?: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  techStack: string[];
  challenges: string;
  learningOutcomes: string[];
  githubUrl: string;
  liveUrl: string;
  futureScope: string;
  databaseSchema?: string;
  flowDiagram?: string;
  timeline: string;
  sortOrder?: number;
}

export interface Blog {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  downloadUrl: string;
  previewUrl: string;
  verifyUrl?: string;
  scoreOrLevel?: string;
  sortOrder?: number;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
  method: string;
  dpdpConsent?: boolean;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "project" | "certificate" | "achievement";
  imageUrl: string;
  sortOrder?: number;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  status: string;
  years: string;
  category: string;
  sortOrder?: number;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  scoreLabel: string;
  coursework: string;
  achievements: string;
  sortOrder?: number;
}

export interface BioData {
  id?: string;
  name?: string;
  objective: string;
  biography: string;
  gpaValue: string;
}

/** Curated 7 flagship & real-world production projects */
export const CURATED_PROJECTS: Project[] = [
  {
    id: "alamaari-interiors",
    title: "Alamaari Interiors : Marketing Platform & CMS",
    category: "Full Stack Development",
    tags: ["Next.js 16", "React 19", "TypeScript", "Firebase", "Tailwind CSS"],
    image: "/projects/alamaari-interiors.png",
    gallery: ["/projects/alamaari-interiors.png"],
    description:
      "Production marketing platform and headless operations CMS engineered for a modular interiors enterprise with an interactive estimation wizard and optimized WebP asset pipeline.",
    problem:
      "Traditional interior design showcases suffered from heavy unoptimized media payloads, slow mobile page loads, and manual lead routing across portfolio and hiring requests.",
    solution:
      "Engineered a Next.js 16 + Tailwind + Firebase storefront featuring an interactive estimation wizard, isolated portfolio and careers CMS portal, WebP LCP optimization reaching 93 Mobile and 95+ Desktop PageSpeed, and hardened security rules.",
    architecture:
      "Static Next.js App Router frontend served on Firebase CDN paired with Cloud Firestore, Firebase Storage media buckets, and isolated admin security boundaries.",
    features: [
      "Interactive modular home interior cost estimation wizard",
      "Isolated CMS manager for showcase rooms & career postings",
      "Mobile PageSpeed 93 / Desktop 95+ optimization",
      "Cloud Firestore lead capture with spam guards",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Firebase Firestore", "Firebase Auth"],
    challenges:
      "Minimizing hero image LCP across 3G/4G connections while preserving high-res architectural textures via responsive WebP transcoding.",
    learningOutcomes: [
      "Core Web Vitals tuning across mobile and desktop viewports",
      "Multi-tenant CMS security rule design in Cloud Firestore",
      "Production domain deployment and SSL cache headers",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://alamaari02.web.app",
    futureScope: "Real-time 3D kitchen configurator presets linked to BOM estimates.",
    databaseSchema:
      "portfolios (id, title, roomType, images[]) | estimates (id, areaSqft, finishTier, customerContact) | careers (id, role, status)",
    flowDiagram: "Landing UI -> Interactive Estimator -> Firestore Lead Write -> Admin CMS Review",
    timeline: "Oct - Nov 2026",
    sortOrder: 1,
  },
  {
    id: "medflix",
    title: "Medflix : Verified Pharmacy & OCR Platform",
    category: "Machine Learning / HealthTech",
    tags: ["React 19", "Gemini Vision OCR", "Firebase", "Razorpay", "Tailwind CSS"],
    image: "/projects/medflix.png",
    gallery: ["/projects/medflix.png", "/evidence/project-expo-1st-prize.webp"],
    description:
      "1st Prize winner at RIT Project Expo 2026 — verified telemedicine and pharmacy commerce platform enforcing pharmacist prescription verification via Gemini Vision OCR and atomic Firestore inventory.",
    problem:
      "Online medicine orders often lack strict pharmacist Schedule-H prescription validation gates and suffer from overselling concurrent stock during flash demand.",
    solution:
      "Built an end-to-end fulfillment pipeline using Gemini Vision OCR to parse prescriptions before a human pharmacist verification gate releases encrypted Razorpay checkout backed by atomic Firestore batch decrements.",
    architecture:
      "React 19 SPA with Cloud Firestore ACID transactions, Firebase Authentication role claims (Customer vs Licensed Pharmacist), Gemini Multimodal API extraction, and Razorpay verification.",
    features: [
      "Gemini Vision OCR medicine extraction from prescription photos",
      "Mandatory human pharmacist Schedule-H verification gate",
      "Atomic Cloud Firestore inventory lock transactions",
      "Razorpay checkout workflow & dispatch audit trail",
    ],
    techStack: ["React 19", "TypeScript", "Gemini Vision OCR", "Cloud Firestore", "Firebase Auth", "Razorpay"],
    challenges:
      "Preventing double-decrement race conditions on popular OTC & Rx stock using Firestore runTransaction isolation.",
    learningOutcomes: [
      "Healthcare compliance workflow modeling (Schedule-H gates)",
      "Prompt engineering structured JSON extraction from messy handwritten images",
      "Atomic transactional inventory consistency in NoSQL",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://medflix1.web.app",
    futureScope: "Real-time automated courier tracking webhook updates.",
    databaseSchema:
      "medicines (id, name, scheduleH, stock) | prescriptions (id, ocrItems[], verifiedBy, status) | orders (id, userId, txId)",
    flowDiagram: "Upload Rx -> Gemini OCR Parse -> Pharmacist Gate -> Atomic Transaction -> Razorpay",
    timeline: "Jan - Mar 2026",
    sortOrder: 2,
  },
  {
    id: "signify",
    title: "Signify : Offline Edge Sign Language AI",
    category: "Machine Learning / HealthTech",
    tags: ["MediaPipe WASM", "Scikit-Learn", "Three.js", "Next.js", "Web Speech API"],
    image: "/projects/signify.png",
    gallery: ["/projects/signify.png", "/evidence/hack-the-horizon-2.webp"],
    description:
      "Zero-server-latency assistive sign language interpreter running 28.5 FPS WASM MediaPipe landmark extraction and ExtraTrees classification (97.07% ISL, 99.24% ASL) alongside a Three.js 3D avatar.",
    problem:
      "Server-roundtrip video inference adds unacceptable lag and fails completely in low-bandwidth accessibility environments.",
    solution:
      "Compiled hand-landmark geometric normalization and decision classifiers purely client-side inside WASM/JS threads with bidirectional Three.js sign rendering and 6-language Text-to-Speech synthesis.",
    architecture:
      "Client-side MediaPipe Hands WASM runtime extracting 21 3D landmarks per hand, normalized to translation/scale invariance before ExtraTrees inference and Three.js skeletal playback.",
    features: [
      "Client-side 28.5 FPS MediaPipe WASM landmark tracking",
      "97.07% ISL / 99.24% ASL classification accuracy",
      "Interactive Three.js 3D skeletal sign-language avatar",
      "6-language Web Speech TTS voice readout",
    ],
    techStack: ["Next.js", "TypeScript", "MediaPipe WASM", "Scikit-Learn", "Three.js", "Web Speech API"],
    challenges:
      "Compressing multi-thousand-tree inference weights so model load completes quickly without blocking the main animation thread.",
    learningOutcomes: [
      "Edge AI feature engineering with normalized Euclidean landmark geometry",
      "High-FPS canvas + WebGL animation scheduling in browser tabs",
      "Offline-first assistive PWA architecture",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://xforce-sign.web.app",
    futureScope: "Continuous word/phrase temporal Transformer recognition on WebGPU.",
    databaseSchema: "Local IndexedDB vocabulary glossary & phrase buffer (zero server video upload)",
    flowDiagram: "Webcam -> MediaPipe WASM (21 pts) -> Normalized Vector -> Classifier -> Text + 3D + TTS",
    timeline: "2026 Hackathon Build",
    sortOrder: 3,
  },
  {
    id: "annapoorna-mithai",
    title: "Annapoorna Mithai : D2C Storefront & CRM",
    category: "Full Stack Development",
    tags: ["React 19", "TanStack Start", "Shopify GraphQL", "Firebase CRM", "WhatsApp"],
    image: "/projects/annapoorna-mithai.png",
    gallery: ["/projects/annapoorna-mithai.png"],
    description:
      "Omnichannel traditional confectionery platform uniting Shopify Storefront GraphQL commerce, dynamic festive pricing banners, Firebase customer loyalty profiles, and guided WhatsApp fulfillment.",
    problem:
      "Regional food brands lose repeat order margins to third-party aggregator fees and lack lightweight custom box-assortment checkout flows on mobile.",
    solution:
      "Architected a custom storefront reading live Shopify catalog SKUs over GraphQL, paired with Cloud Firestore order CRM sync and one-tap structured WhatsApp dispatch links.",
    architecture:
      "TanStack Start + React 19 UI consuming headless Shopify Storefront API alongside Firebase Authentication and Cloud Firestore order analytics.",
    features: [
      "Real-time Shopify GraphQL inventory & variant filtering",
      "Direct kitchen-pricing festive specials carousel",
      "Firebase CRM loyalty & regional delivery slot tracking",
      "WhatsApp pre-filled structured cart handoff",
    ],
    techStack: ["React 19", "TanStack Start", "TypeScript", "Shopify Storefront API", "Firebase", "Tailwind CSS"],
    challenges:
      "Keeping cart variant state cleanly synced between Shopify checkout permalinks and WhatsApp express orders.",
    learningOutcomes: [
      "Headless Shopify Storefront GraphQL query optimization",
      "Direct-to-consumer conversion funnel engineering",
      "Hybrid CRM + messaging checkout automation",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://annapoornamithai.in",
    futureScope: "Automated UPI payment webhooks and live kitchen batch status timers.",
    databaseSchema: "customers (uid, phone, orders[]) | loyalty_points (id, balance) | storefront_config (banner, specials)",
    flowDiagram: "Browse Catalogue -> Variant Cart -> Shopify GraphQL Checkout or WhatsApp CRM",
    timeline: "Oct - Dec 2026",
    sortOrder: 4,
  },
  {
    id: "faces-analytics",
    title: "FACES : Course Evaluation & NAAC/NBA Governance",
    category: "Enterprise Software",
    tags: ["React", "Cloud Firestore", "Gemini Flash", "Recharts", "RBAC"],
    image: "/projects/faces-analytics.png",
    gallery: ["/projects/faces-analytics.png"],
    description:
      "Four-role academic governance portal managing 190+ students and 59 courses using zero-read decoupled atomic writeBatch pipelines, Gemini Flash feedback synthesis, and NAAC/NBA CO-PO charts.",
    problem:
      "Manual end-semester faculty evaluations suffer from spreadsheet bottlenecks, duplicate reads exceeding Spark DB quotas, and slow qualitative comment summarization.",
    solution:
      "Designed a decoupled feedback ingestion pipeline using atomic Firestore writeBatch counters with anonymous tokens, plus Gemini Flash executive summaries and Recharts department dashboards.",
    architecture:
      "Four-tier RBAC UI (Student, Faculty, HOD, Principal/NAAC Coordinator) backed by pre-aggregated Firestore rollup docs to stay under free Spark read limits.",
    features: [
      "Four-role strict RBAC access isolation",
      "Zero-read atomic writeBatch counter aggregation",
      "Gemini Flash automated qualitative survey insights",
      "Exportable NAAC / NBA CO-PO compliance reports",
    ],
    techStack: ["React", "TypeScript", "Cloud Firestore", "Gemini Flash", "Recharts", "Tailwind CSS"],
    challenges:
      "Structuring feedback documents so anonymous student submissions remain unlinkable yet strictly once-per-course idempotent.",
    learningOutcomes: [
      "Cost-optimized NoSQL rollup modeling under Spark plan read caps",
      "Multi-role RBAC enforcement via Firestore Security Rules",
      "Automated executive summarization over tabular qualitative surveys",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://faces-001.web.app",
    futureScope: "Automated semester timetable & OBE syllabus CO mapping imports.",
    databaseSchema: "courses (id, facultyId, counters) | allocations (studentId, submittedCourses[]) | reports (termId, aiSummary)",
    flowDiagram: "Student Submit -> Token Lock -> Atomic writeBatch Rollup -> Gemini Flash Summary",
    timeline: "2026 Academic Deploy",
    sortOrder: 5,
  },
  {
    id: "examseat-internship",
    title: "ExamSeat : AJ Solutions Internship Platform",
    category: "Full Stack Development",
    tags: ["React", "Node.js", "PostgreSQL", "Express", "JWT", "PDFKit"],
    image: "/projects/examseat-internship.png",
    gallery: ["/projects/examseat-internship.png", "/evidence/aj-solutions-internship.webp"],
    description:
      "Shipped during Full-Stack Development Internship at AJ Solutions — institutional exam seating allocator with cohort-alternating algorithm, Excel bulk ingestion, QR/UTR fee checks, and 3 PDFKit print engines.",
    problem:
      "College examination cells waste days manually interleaving departments in Excel and formatting hall charts, bench stickers, and nominal rolls.",
    solution:
      "Built a full-stack React + Express + PostgreSQL platform executing deterministic cohort-alternating seating algorithms across multi-wing halls with instant PDFKit print generation.",
    architecture:
      "RESTful Node.js/Express API secured by JWT cookies, normalized 3NF PostgreSQL tables with row constraints, XLSX parser, and 3 specialized PDFKit layout generators.",
    features: [
      "Cohort-alternating anti-malpractice seating algorithm",
      "Bulk XLSX student roster & hall matrix uploader",
      "3 PDFKit report generators (Hall Plan, Bench Labels, Nominal Roll)",
      "QR/UTR fee clearance verification module",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "JWT", "PDFKit"],
    challenges:
      "Balancing uneven leftover department batches without placing same-subject cohorts adjacent across irregular grid columns.",
    learningOutcomes: [
      "End-to-end production sprint delivery during industry internship",
      "3NF PostgreSQL schema design & transactional bulk inserts",
      "Automated PDF document pagination geometry",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://exam-seating-allocation-system.vercel.app",
    futureScope: "Live invigilator attendance scan via student barcode badges.",
    databaseSchema: "students (reg_no, dept_code, fee_utr) | halls (id, rows, cols) | allocations (exam_id, hall_id, seat_idx, reg_no)",
    flowDiagram: "Excel Roster -> Cohort Alternator -> PostgreSQL Tx -> 3 PDFKit Print Engines",
    timeline: "Jun 2026 (AJ Solutions Intern)",
    sortOrder: 6,
  },
  {
    id: "crackers-falls",
    title: "Crackers Falls : Wholesale Catalog & POS",
    category: "Full Stack Development",
    tags: ["React", "Three.js", "jsPDF", "WhatsApp API", "Tailwind CSS"],
    image: "/projects/crackers-falls.png",
    gallery: ["/projects/crackers-falls.png"],
    description:
      "Commercial wholesale storefront and counter POS engine serving 110+ SKUs with interactive Three.js 3D showcase, multi-page PDF catalogue compiler, and instant WhatsApp wholesale quotation checkout.",
    problem:
      "Seasonal wholesale distributors relied on static blurred PDF price lists and slow manual WhatsApp calculations during peak order bursts.",
    solution:
      "Built an ultra-fast responsive catalog with live quantity pricing tiers, offline-capable counter billing invoices, automated PDF catalogue compiler, and instant formatted WhatsApp order summaries.",
    architecture:
      "High-speed React storefront with dynamic SKU filtering, client-side jsPDF invoice & brochure builder, and Three.js interactive showcase canvas.",
    features: [
      "110+ SKU live searchable wholesale catalogue & tier pricing",
      "Counter POS estimate & instant PDF invoice generator",
      "Interactive Three.js visual showcase section",
      "Zero-friction formatted WhatsApp quotation checkout",
    ],
    techStack: ["React", "TypeScript", "Three.js", "jsPDF", "WhatsApp API", "Tailwind CSS"],
    challenges:
      "Rendering multi-page branded PDF tables smoothly inside low-RAM Android mobile browsers without freezing UI scroll.",
    learningOutcomes: [
      "High-SKU state memoization and fast client filtering",
      "Automated jsPDF multi-page print pagination",
      "Commercial POS UX built for real merchant throughput",
    ],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://crackersfalls.in",
    futureScope: "GST B2B bulk invoice batch exports.",
    databaseSchema: "products (sku, title, category, mrp, wholesalePrice) | invoices (id, lineItems[], discount, total)",
    flowDiagram: "Catalog Filter -> Cart & POS Calc -> jsPDF Invoice -> WhatsApp Dispatch",
    timeline: "2026 Commercial Launch",
    sortOrder: 7,
  },
];

/** Curated 8 major & verified certifications */
export const CURATED_CERTIFICATES: Certificate[] = [
  {
    id: "cert-03-swayam-aiml",
    title: "AI_ML using Python (NCrF Level 4.5, 92%)",
    issuer: "SWAYAM Plus (IITM Pravartak)",
    date: "July 2026",
    credentialId: "SWAYAM-IITM-2026-92",
    downloadUrl: "/certificates/swayam-aiml-python.webp",
    previewUrl: "/certificates/swayam-aiml-python.webp",
    verifyUrl: "/certificates/swayam-aiml-python.webp",
    scoreOrLevel: "92% Proctored",
    sortOrder: 1,
  },
  {
    id: "cert-02-nptel-java",
    title: "Programming In Java (Elite Silver, 83%)",
    issuer: "NPTEL (IIT Kharagpur / SWAYAM)",
    date: "Jul - Oct 2025",
    credentialId: "NPTEL25CS110S469000736",
    downloadUrl: "/certificates/nptel-java-silver.webp",
    previewUrl: "/certificates/nptel-java-silver.webp",
    verifyUrl: "/certificates/nptel-java-silver.webp",
    scoreOrLevel: "Elite Silver · 83%",
    sortOrder: 2,
  },
  {
    id: "cert-01-nptel-dsa-java",
    title: "Data Structure and Algorithms using Java (Elite, 78%)",
    issuer: "NPTEL (IIT Kharagpur / SWAYAM)",
    date: "Jul - Oct 2026",
    credentialId: "NPTEL26CS162S867601184",
    downloadUrl: "/certificates/nptel-dsa-java.pdf",
    previewUrl: "/certificates/nptel-dsa-java.webp",
    verifyUrl: "/certificates/nptel-dsa-java.pdf",
    scoreOrLevel: "Elite · 78%",
    sortOrder: 3,
  },
  {
    id: "cert-11-hackerrank-sql",
    title: "SQL (Advanced) Skill Certification",
    issuer: "HackerRank",
    date: "March 2026",
    credentialId: "HR-SQL-ADV-2026",
    downloadUrl: "/certificates/hackerrank-sql-advanced.webp",
    previewUrl: "/certificates/hackerrank-sql-advanced.webp",
    verifyUrl: "/certificates/hackerrank-sql-advanced.webp",
    scoreOrLevel: "Verified Assessment",
    sortOrder: 4,
  },
  {
    id: "cert-06-aws-genai",
    title: "AWS Certified Generative AI Developer (AIP-C01) Prep",
    issuer: "LinkedIn Learning (30h 16m)",
    date: "June 2026",
    credentialId: "LI-AWS-AIP-C01",
    downloadUrl: "/certificates/linkedin-aws-genai.webp",
    previewUrl: "/certificates/linkedin-aws-genai.webp",
    verifyUrl: "/certificates/linkedin-aws-genai.webp",
    scoreOrLevel: "30h 16m Track",
    sortOrder: 5,
  },
  {
    id: "cert-04-coursera-cloud",
    title: "Cloud Computing Foundations",
    issuer: "Duke University (Coursera)",
    date: "October 2026",
    credentialId: "MQBEBA7K9AYY",
    downloadUrl: "/certificates/coursera-duke-cloud.pdf",
    previewUrl: "/certificates/coursera-duke-cloud.webp",
    verifyUrl: "https://coursera.org/verify/MQBEBA7K9AYY",
    scoreOrLevel: "Verified Track",
    sortOrder: 6,
  },
  {
    id: "cert-10-celonis-rising-star",
    title: "Process Intelligence Rising Star - Automation",
    issuer: "Celonis Academy",
    date: "December 2026",
    credentialId: "8ae844ef-6232-4ff3-8216-12f6f0220727",
    downloadUrl: "/certificates/celonis-rising-star.pdf",
    previewUrl: "/certificates/celonis-rising-star.webp",
    verifyUrl: "https://www.credly.com/badges/8ae844ef-6232-4ff3-8216-12f6f0220727",
    scoreOrLevel: "Rising Star",
    sortOrder: 7,
  },
  {
    id: "cert-aj-internship",
    title: "Full Stack Development Internship Certificate",
    issuer: "AJ Solutions",
    date: "June 2026",
    credentialId: "AJS-FSD2026-953624104043-EZH",
    downloadUrl: "/evidence/aj-solutions-internship.webp",
    previewUrl: "/evidence/aj-solutions-internship.webp",
    verifyUrl: "/evidence/aj-solutions-internship.webp",
    scoreOrLevel: "3-Week Production Intern",
    sortOrder: 8,
  },
];

export const CURATED_SKILLS: Skill[] = [
  { id: "sk-java", name: "Java (NPTEL Elite Silver 83% + DSA 78%)", level: 92, status: "Proficient", years: "3 Years", category: "Languages", sortOrder: 1 },
  { id: "sk-ts", name: "TypeScript & JavaScript (ES2024)", level: 94, status: "Production", years: "2+ Years", category: "Languages", sortOrder: 2 },
  { id: "sk-python", name: "Python (SWAYAM IITM AI/ML 92%)", level: 88, status: "Certified", years: "2 Years", category: "Languages", sortOrder: 3 },
  { id: "sk-sql", name: "SQL (HackerRank Advanced)", level: 92, status: "Certified", years: "2+ Years", category: "Languages", sortOrder: 4 },
  { id: "sk-c", name: "C / C++ & Core Systems", level: 82, status: "Proficient", years: "2 Years", category: "Languages", sortOrder: 5 },

  { id: "sk-next", name: "Next.js 16 & React 19", level: 94, status: "Production", years: "2 Years", category: "Frontend & UI", sortOrder: 6 },
  { id: "sk-tailwind", name: "Tailwind CSS v4 & Framer Motion", level: 93, status: "Production", years: "2 Years", category: "Frontend & UI", sortOrder: 7 },
  { id: "sk-three", name: "Three.js & Interactive WebGL", level: 84, status: "Production", years: "1.5 Years", category: "Frontend & UI", sortOrder: 8 },
  { id: "sk-tanstack", name: "TanStack Start & Vite", level: 88, status: "Production", years: "1.5 Years", category: "Frontend & UI", sortOrder: 9 },

  { id: "sk-node", name: "Node.js, Express & REST APIs", level: 89, status: "Production", years: "2 Years", category: "Backend & Databases", sortOrder: 10 },
  { id: "sk-firebase", name: "Cloud Firestore, Auth & Hosting", level: 92, status: "Production", years: "2 Years", category: "Backend & Databases", sortOrder: 11 },
  { id: "sk-postgres", name: "PostgreSQL & 3NF Relational Design", level: 88, status: "Internship", years: "2 Years", category: "Backend & Databases", sortOrder: 12 },
  { id: "sk-shopify", name: "Shopify Storefront GraphQL & Zod", level: 86, status: "Production", years: "1.5 Years", category: "Backend & Databases", sortOrder: 13 },

  { id: "sk-gemini", name: "Gemini Vision / Flash Multimodal AI", level: 88, status: "Awarded", years: "1.5 Years", category: "AI, Cloud & QA", sortOrder: 14 },
  { id: "sk-mediapipe", name: "MediaPipe WASM & Scikit-Learn", level: 86, status: "Edge AI", years: "1.5 Years", category: "AI, Cloud & QA", sortOrder: 15 },
  { id: "sk-playwright", name: "Playwright / Selenium QA & Security", level: 86, status: "Automated QA", years: "1.5 Years", category: "AI, Cloud & QA", sortOrder: 16 },
  { id: "sk-git", name: "Git, GitHub Actions & Linux", level: 90, status: "Daily Driver", years: "3 Years", category: "AI, Cloud & QA", sortOrder: 17 },
];

export const CURATED_EDUCATION: EducationItem[] = [
  {
    id: "edu-rit",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "Ramco Institute of Technology (Autonomous)",
    location: "Rajapalayam, Tamil Nadu, India",
    duration: "Aug 2024 - May 2028",
    score: "7.57 CGPA",
    scoreLabel: "3rd Year · Ongoing",
    coursework: "Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Full-Stack Engineering, AI & ML",
    achievements: "1st Prize RIT Project Expo 2026 (Medflix), Cipher Carnival CTF Winner, 222+ LeetCode Solved (Top 4.86%), IEEE Member #102259844",
    sortOrder: 1,
  },
  {
    id: "edu-hse",
    degree: "Higher Secondary Education (HSE - Computer Science)",
    institution: "Tamil Nadu State Board",
    location: "Sivakasi, Tamil Nadu",
    duration: "2022 - 2024",
    score: "84.5%",
    scoreLabel: "12th Board Aggregate",
    coursework: "Computer Science, Physics, Chemistry, Mathematics",
    achievements: "Strong STEM aggregate with foundational algorithmic programming",
    sortOrder: 2,
  },
];

export const CURATED_BIO: BioData = {
  id: "main",
  name: "Ezhilarasan M",
  objective:
    "Third-year Computer Science undergraduate (CGPA 7.57) with software engineering internship experience and live production client deployments, seeking Software Engineering roles to build scalable, reliable systems and apply strong computer science and problem-solving fundamentals.",
  biography:
    "Hello! I am Ezhilarasan M, a Computer Science Engineering student at Ramco Institute of Technology (2024–2028) and Full-Stack Developer based in Tamil Nadu, India.\n\nI have shipped live commercial stores (Alamaari Interiors, Annapoorna Mithai, Crackers Falls), completed a Full-Stack Development Internship at AJ Solutions building the ExamSeat PostgreSQL platform, and won 1st Prize at RIT Project Expo 2026 for Medflix. I specialize in connecting responsive frontend interfaces with resilient, security-hardened cloud databases.",
  gpaValue: "7.57",
};

export const CURATED_GALLERY: GalleryItem[] = [
  { id: "gal-portrait", title: "Ezhilarasan M — Portrait", category: "achievement", imageUrl: "/images/ezhilarasan-portrait.jpg", sortOrder: 1 },
  { id: "gal-expo-1st", title: "1st Prize RIT Project Expo 2026 (Medflix)", category: "achievement", imageUrl: "/evidence/project-expo-1st-prize.webp", sortOrder: 2 },
  { id: "gal-aj-intern", title: "AJ Solutions Full-Stack Internship Certificate", category: "certificate", imageUrl: "/evidence/aj-solutions-internship.webp", sortOrder: 3 },
  { id: "gal-swayam", title: "SWAYAM Plus AI/ML Python (92%)", category: "certificate", imageUrl: "/certificates/swayam-aiml-python.webp", sortOrder: 4 },
  { id: "gal-nptel-java", title: "NPTEL Programming In Java (Elite Silver 83%)", category: "certificate", imageUrl: "/certificates/nptel-java-silver.webp", sortOrder: 5 },
  { id: "gal-nptel-dsa", title: "NPTEL Data Structures & Algorithms using Java (Elite 78%)", category: "certificate", imageUrl: "/certificates/nptel-dsa-java.webp", sortOrder: 6 },
  { id: "gal-duke-cloud", title: "Duke University Cloud Computing Foundations", category: "certificate", imageUrl: "/certificates/coursera-duke-cloud.webp", sortOrder: 7 },
  { id: "gal-celonis", title: "Celonis Process Intelligence Rising Star", category: "certificate", imageUrl: "/certificates/celonis-rising-star.webp", sortOrder: 8 },
  { id: "gal-hack-horizon", title: "Hack the Horizon 2.0 Showcase (Signify)", category: "achievement", imageUrl: "/evidence/hack-the-horizon-2.webp", sortOrder: 9 },
  { id: "gal-ctf", title: "Cipher Carnival CTF 1st Prize", category: "achievement", imageUrl: "/evidence/ctf-award-photo.webp", sortOrder: 10 },
  { id: "gal-alamaari", title: "Alamaari Interiors Production Platform", category: "project", imageUrl: "/projects/alamaari-interiors.png", sortOrder: 11 },
  { id: "gal-medflix", title: "Medflix Gemini OCR Pharmacy UI", category: "project", imageUrl: "/projects/medflix.png", sortOrder: 12 },
  { id: "gal-signify", title: "Signify Edge WASM Vision Interface", category: "project", imageUrl: "/projects/signify.png", sortOrder: 13 },
];

export const CURATED_BLOGS: Blog[] = [
  {
    slug: "edge-computer-vision-with-mediapipe-wasm",
    title: "Running Real-Time Sign Language AI Purely Client-Side with MediaPipe WASM",
    excerpt:
      "How Signify eliminated backend video streaming latency by pairing 28.5 FPS client-side WASM landmark geometry with ExtraTrees classification and Three.js.",
    content: `## Why Edge Inference Matters

Streaming webcam video to cloud GPUs kills accessibility in rural classrooms and adds noticeable lag.

### Geometric Normalization Pipeline

By capturing 21 3D hand landmarks per frame inside WebAssembly, we transform raw screen pixels into scale-invariant vectors before running an in-browser tree classifier.

\`\`\`ts
// Translation & scale invariance around wrist keypoint (index 0)
const origin = landmarks[0];
const scale = Math.hypot(landmarks[9].x - origin.x, landmarks[9].y - origin.y) || 1;
const normalized = landmarks.flatMap((pt) => [
  (pt.x - origin.x) / scale,
  (pt.y - origin.y) / scale,
  pt.z / scale,
]);
\`\`\`

The result: **97.07% ISL and 99.24% ASL accuracy** running smoothly at **28.5 FPS** without server costs.`,
    category: "Applied AI",
    date: "November 2026",
    readTime: "4 Min Read",
    tags: ["MediaPipe", "WASM", "TypeScript", "Three.js", "Edge AI"],
  },
  {
    slug: "atomic-transactions-and-firestore-security-rules",
    title: "Hardening Static Next.js Portfolios on Firebase Spark with Firestore Rules",
    excerpt:
      "Structuring zero-server static exports (output: \"export\") with Firebase Authentication allowlists, atomic stock transactions, and validated enquiry intake.",
    content: `## Security Without a Node Server

On static Firebase Hosting, there are no private API servers sitting in front of your database — which means **Cloud Firestore Security Rules** *are* your backend security perimeter.

### Core Principles Applied Across ezhil.tech & Medflix

- **Strict Email Allowlists:** Admin writes require \`request.auth != null\` and email verification inside rules.
- **No Unbounded Field Injection:** Validate field keys, string lengths, and enums natively in CEL rules using \`.keys().hasOnly([...])\`.
- **Atomic Counters:** Inside FACES and Medflix, \`runTransaction\` and \`writeBatch\` prevent quota exhaustion and inventory double-spending.`,
    category: "Firebase & Cloud",
    date: "December 2026",
    readTime: "5 Min Read",
    tags: ["Firebase", "Firestore", "Security Rules", "Next.js", "Static Export"],
  },
  {
    slug: "engineering-examseat-during-aj-solutions-internship",
    title: "Designing Cohort-Alternating Seat Allocation with PostgreSQL & PDFKit",
    excerpt:
      "Inside the AJ Solutions internship sprint building ExamSeat: relational 3NF schemas, XLSX roster ingestion, and 3 PDF print engines.",
    content: `## Solving Exam Hall Constraints Deterministically

College examination cells must seat overlapping cohorts alternately across uneven classroom rows while preserving roll-order tracking.

### Production Engineering Highlights

- **Bulk Excel Ingestion:** Parsed student lists and fee verification QR/UTR proofs safely inside PostgreSQL transactions.
- **Automated Print Pack:** Generated hall charts, desk slip tags, and nominal rolls simultaneously using **3 PDFKit builders**.`,
    category: "Full Stack Systems",
    date: "June 2026",
    readTime: "4 Min Read",
    tags: ["PostgreSQL", "Node.js", "Express", "PDFKit", "Internship"],
  },
  {
    slug: "backend-and-system-design-in-production",
    title: "Production Backend & System Design Patterns Across ezhil.tech, Medflix & ExamSeat",
    excerpt:
      "How edge rate limiting, circuit breakers, jittered retries, idempotent Firestore transactions, 3NF PostgreSQL indexing, and observability keep production apps resilient.",
    content: `## Designing Reliable Systems Under Real Traffic

Modern full-stack engineering extends far beyond UI components. Across **ezhil.tech**, **Medflix**, **FACES**, **ExamSeat**, and our **Cloudflare Worker AI Gateway**, reliability starts with explicit failure boundaries.

### Traffic Management & Edge Resilience

- **Rate Limiting & Backpressure:** Sliding-window per-IP rate limiting returns HTTP \`429\` with \`Retry-After\` headers alongside strict \`64KB\` payload size caps.
- **Timeouts, Jittered Retries & Circuit Breakers:** Every upstream API and JWKS verification call runs inside an \`AbortController\` timeout budget, uses randomized full-jitter exponential backoff on transient \`429\`/\`503\` errors, and trips a \`CLOSED -> OPEN -> HALF_OPEN\` circuit breaker on consecutive upstream failures.
- **Liveness, Readiness & Observability:** \`/healthz\` and \`/readyz\` probes isolate process liveness from dependency readiness while every request carries an \`X-Request-Id\` correlation header in structured JSON logs.

### Data Integrity, Security & Compliance

- **Atomic Concurrency Control:** Medflix prevents double-spending medicine stock with Cloud Firestore \`runTransaction\` isolation; ExamSeat enforces 3NF PostgreSQL constraints and parameterized queries.
- **Defense-in-Depth:** Strict CORS origin allowlists, HSTS, \`Content-Security-Policy\`, server-side Zod + Firestore Rules validation, and affirmative **India DPDP Act 2023** consent protect user data end-to-end.`,
    category: "System Design",
    date: "December 2026",
    readTime: "6 Min Read",
    tags: ["System Design", "Backend", "Cloudflare Workers", "PostgreSQL", "Security"],
  },
];
