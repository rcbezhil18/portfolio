import {
  CertificationItem,
  CompetitiveMetric,
  ExperienceItem,
  ProfileSummary,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";

export const PROFILE_SEED: ProfileSummary = {
  id: "main",
  name: "Ezhilarasan M",
  registerNumber: "953624104043",
  programme: "B.E.",
  department: "Computer Science and Engineering",
  institution: "Ramco Institute of Technology (Autonomous), Rajapalayam",
  studyPeriod: "Aug 2024 - May 2028",
  cgpa: "7.57",
  location: "Sivakasi, Tamil Nadu, India",
  emailPrimary: "rcbezhil18@gmail.com",
  emailAcademic: "953624104043@ritrjpm.ac.in",
  phone: "+91 87542 63278",
  githubUrl: "https://github.com/rcbezhil18",
  linkedinUrl: "https://www.linkedin.com/in/ezhilarasan--m",
  ieeeMemberId: "#102259844",
  availabilityBadge: "Available for Internships & Product Builds",
  headline: "Full-Stack Systems & Applied AI Engineer",
  subheadline:
    "Shipping production retail platforms, edge computer vision models, and resilient cloud architectures from Sivakasi to the web.",
  bio: "Third-year B.E. Computer Science and Engineering undergraduate (CGPA 7.57) at Ramco Institute of Technology with industry internship experience at AJ Solutions and five live client production deployments. Skilled in React 19, Next.js 16, TypeScript, Firebase, PostgreSQL, Java, and Python ML (MediaPipe, Scikit-Learn, Gemini API). Solved 222 LeetCode problems (Beats 94.2%) and earned 1st Prize in Cybersecurity CTF and RIT Project Expo.",
  careerObjective:
    "Third-year Computer Science undergraduate (CGPA 7.57) and Full-Stack & Applied AI Engineer focused on scalable web platforms, secure Firebase and PostgreSQL data architectures, and real-time computer vision. Seeking software engineering internships and high-impact product engineering collaborations.",
  lastUpdated: "2026-12-13",
};

export const PROJECTS_SEED: ProjectItem[] = [
  // 5 LIVE INDUSTRY / CLIENT PRODUCTION SYSTEMS
  {
    id: "alamaari-interiors",
    title: "Alamaari Interiors : Marketing Platform & CMS",
    subtitle: "Modular Interiors Enterprise Storefront & Operations Hub",
    track: "industry",
    category: "Industry Production",
    period: "Oct - Nov 2026",
    organization: "Alamaari Interiors (alamaari.in)",
    badge: "93 Mobile / 95+ Desktop",
    featured: true,
    sortOrder: 1,
    tags: ["Next.js 16", "Firebase", "Tailwind CSS", "CMS", "WebP/LCP"],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Firebase", "WebP Pipeline"],
    description:
      "Production marketing platform and headless operations CMS engineered for a modular interiors enterprise with an interactive estimation wizard and optimized WebP asset pipeline.",
    problem:
      "Traditional interior design showcases suffered from heavy unoptimized media payloads, slow mobile page loads, and manual lead routing across portfolio and hiring requests.",
    solution:
      "Engineered a Next.js 16 + Tailwind + Firebase storefront featuring an interactive estimation wizard, isolated portfolio and careers CMS portal, WebP LCP optimization reaching 93 Mobile and 95+ Desktop PageSpeed, and hardened security rules.",
    architecture:
      "Static Next.js App Router frontend served on Firebase CDN paired with Cloud Firestore, Firebase Storage media buckets, and isolated admin security boundaries.",
    features: [
      "Interactive multi-step project estimation wizard",
      "Portfolio and Careers CMS admin operations dashboard",
      "WebP & LCP media pipeline (93 Mobile / 95+ Desktop PageSpeed)",
      "Hardened Cloud Firestore & Storage security rules",
    ],
    outcomes: [
      "Shipped live enterprise platform (alamaari.in / alamaari02.web.app)",
      "Achieved 93+ mobile and 95+ desktop PageSpeed benchmarks",
      "Streamlined consultation capture and hiring triage (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    liveUrl: "https://alamaari02.web.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/alamaari-interiors.png",
    databaseSchema: "Leads (id, name, phone, propertyType, budgetBand, createdAt) | PortfolioItems (id, category, title, galleryUrls) | Careers (id, role, status)",
    flowDiagram: "Estimate Wizard -> Client Validation -> Cloud Firestore Intake -> Admin CMS Triage",
  },
  {
    id: "annapoorna-mithai",
    title: "Annapoorna Mithai : D2C Storefront & CRM",
    subtitle: "Omnichannel E-Commerce, Shopify GraphQL & WhatsApp Sync",
    track: "industry",
    category: "Industry Production",
    period: "Oct - Dec 2026",
    organization: "Annapoorna Mithai, Madurai",
    badge: "Shopify + WhatsApp CRM",
    featured: true,
    sortOrder: 2,
    tags: ["React 19", "TanStack Start", "Shopify API", "Firebase", "CRM"],
    techStack: ["React 19", "TanStack Start", "Shopify Storefront API", "Firebase Firestore", "WhatsApp Sync"],
    description:
      "Modernized omnichannel retail D2C storefront and CRM hub featuring tailored mobile product cards, dedicated desktop shopping flows, Shopify GraphQL catalog sync, and WhatsApp order handoff.",
    problem:
      "A heritage sweets and savories retailer needed high-converting omnichannel retail commerce bridging live Shopify catalog pricing, WhatsApp checkout preferences, and CRM workflows without desktop-only UX friction.",
    solution:
      "Built and revamped a React 19 + TanStack Start + Shopify Storefront + Firebase platform delivering dedicated thumb-zone mobile product cards, bespoke desktop FAQ and checkout experiences, and live WhatsApp cart synchronization.",
    architecture:
      "TanStack Start SSR and client commerce layer syncing Shopify Storefront API variants with Cloud Firestore CRM records and pre-filled WhatsApp checkout handoffs.",
    features: [
      "Conversion-focused mobile cards & thumb-zone checkout drawer",
      "Dedicated desktop catalog, pricing comparison & FAQ architecture",
      "Live Shopify Storefront variant sync & WhatsApp order builder",
      "Integrated Firebase CRM operational tracking",
    ],
    outcomes: [
      "Live commercial deployment at annapoornamithai.in",
      "Elevated mobile conversion flow and regional direct-to-kitchen ordering (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    liveUrl: "https://annapoornamithai.in",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/annapoorna-mithai.png",
    databaseSchema: "CartOrders (id, items[], total, channel, whatsappSynced) | Customers (id, phone, preferences)",
    flowDiagram: "Shopify Storefront GraphQL -> Variant Drawer -> Cart Sync -> WhatsApp / Checkout",
  },
  {
    id: "crackers-falls",
    title: "Crackers Falls : Wholesale Catalog & POS",
    subtitle: "110+ SKU Wholesale Catalog, Promo Engine & Counter Billing",
    track: "industry",
    category: "Industry Production",
    period: "Sep 2026",
    organization: "Crackers Falls, Sivakasi",
    badge: "110+ SKUs + POS Billing",
    featured: true,
    sortOrder: 3,
    tags: ["React 19", "Three.js", "Firebase", "POS", "PDF Generator"],
    techStack: ["React 19", "Three.js", "Firebase Firestore", "WhatsApp API", "Multi-Page PDF Engine"],
    description:
      "Full-stack wholesale e-catalog and counter POS billing system digitizing 110+ seasonal SKUs, interactive enquiries, counter checkout, and automated multi-page PDF price list generation.",
    problem:
      "Wholesale fireworks ordering relied on static spreadsheets and slow manual invoice tallying across 110+ SKUs during peak festive demand.",
    solution:
      "Developed a React 19 + Three.js + Firebase storefront supporting 110+ SKUs, instant WhatsApp enquiry generation, promotional pricing engine, POS counter billing, and automated multi-page PDF catalogs.",
    architecture:
      "React 19 SPA with interactive Three.js showcase layer, Cloud Firestore catalog and POS ledger, and client-side multi-page PDF document engine.",
    features: [
      "110+ SKU wholesale catalog with live discount & promo engine",
      "WhatsApp bulk quote builder with order code tracking",
      "Counter POS billing workflow for walk-in wholesale buyers",
      "Automated multi-page printable PDF rate list compiler",
    ],
    outcomes: [
      "Deployed live at crackersfalls.in",
      "Digitized wholesale inventory quoting and counter billing speed (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    liveUrl: "https://crackersfalls.in",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/crackers-falls.png",
    databaseSchema: "Products (sku, name, mrp, netRate, stock) | PosInvoices (id, lineItems[], discount, createdAt)",
    flowDiagram: "Catalog Filter -> Promo Pricing -> POS / WhatsApp Enquiry -> Multi-Page PDF",
  },
  {
    id: "rbk-agencies",
    title: "RBK Agencies : Bilingual Wholesale Store",
    subtitle: "234+ Bilingual English/Tamil Catalog & jsPDF Billing Admin",
    track: "industry",
    category: "Industry Production",
    period: "Nov 2026",
    organization: "RBK Agencies, Sivakasi",
    badge: "234+ Bilingual Items",
    featured: false,
    sortOrder: 4,
    tags: ["React 19", "Firebase", "Bilingual EN/TA", "jsPDF", "EmailJS"],
    techStack: ["React 19", "Firebase Firestore", "Bilingual i18n (EN/TA)", "jsPDF", "EmailJS"],
    description:
      "Bilingual English and Tamil e-catalog and wholesale enquiry platform indexing 234+ products, curated combo bundles, EmailJS alerts, and instant jsPDF billing.",
    problem:
      "Regional buyers needed effortless switching between English and Tamil across 234+ fireworks SKUs paired with instant downloadable wholesale estimates.",
    solution:
      "Built a React 19 + Firebase wholesale catalog supporting live English/Tamil toggling, festive combo packages, EmailJS dispatch alerts, jsPDF bill generation, and Firestore admin controls.",
    architecture:
      "React 19 bilingual storefront backed by Cloud Firestore product catalogs, client jsPDF invoice builder, and EmailJS notification relay.",
    features: [
      "234+ product catalog with live English and Tamil translation",
      "Curated festive combo packs and category accordions",
      "Instant jsPDF itemized bill export and EmailJS order dispatch",
      "Firestore-backed admin pricing and stock visibility controls",
    ],
    outcomes: [
      "Live commercial launch at rbksivakasi.in",
      "Accelerated bilingual product discovery for regional wholesale clients (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    liveUrl: "https://rbksivakasi.in",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/rbk-agencies.png",
  },
  {
    id: "amirtham-doc",
    title: "Amirtham Document Writer : Legal Portal",
    subtitle: "Property Documentation Services & Local JSON-LD SEO Platform",
    track: "industry",
    category: "Industry Production",
    period: "Oct - Nov 2026",
    organization: "Amirtham Document Writer, Coimbatore",
    badge: "JSON-LD Local SEO",
    featured: false,
    sortOrder: 5,
    tags: ["React", "Vite", "Tailwind CSS", "Firestore", "JSON-LD"],
    techStack: ["React", "Vite", "Tailwind CSS", "Cloud Firestore", "Web3Forms", "JSON-LD"],
    description:
      "Citizen-facing property documentation and legal advisory portal featuring Cloud Firestore lead persistence, Web3Forms background delivery, isolated admin dashboard, and structured JSON-LD SEO.",
    problem:
      "Citizens seeking property deed drafting and Tamil Nadu registration guidance lacked transparent service scope clarity and reliable digital consultation intake.",
    solution:
      "Engineered a React + Vite + Tailwind legal portal writing structured consultation requests to Cloud Firestore alongside automated Web3Forms email routing and LegalService JSON-LD local SEO.",
    architecture:
      "Vite SPA persisting verified consultation briefs to Cloud Firestore while dispatching background mail via Web3Forms.",
    features: [
      "Cloud Firestore client enquiry capture & status workflow",
      "Web3Forms background mail notification pipeline",
      "Isolated authenticated admin panel",
      "Schema.org LegalService JSON-LD local search markup",
    ],
    outcomes: [
      "Shipped live production platform at amirthamdoc.in",
      "Improved public transparency for deed & registration guidance (SDG 9, SDG 16)",
    ],
    sdgs: ["SDG 9", "SDG 16"],
    liveUrl: "https://amirthamdoc.in",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/amirtham-doc.png",
  },

  // 6 MAJOR & HACKATHON PROJECTS
  {
    id: "medflix",
    title: "Medflix : Pharmaceutical Operating System",
    subtitle: "1st Prize Project Expo · Gemini OCR + Pharmacist Rx Verification",
    track: "major-hackathon",
    category: "HealthTech / Full Stack",
    period: "Sep 2026",
    organization: "RIT Project Expo 2026 (CSE & RIT-CSI)",
    badge: "1st Prize Winner",
    featured: true,
    sortOrder: 6,
    tags: ["React 19", "Firebase", "Gemini OCR", "Razorpay", "Safety Gates"],
    techStack: ["React 19", "Firebase Auth", "Cloud Firestore Transactions", "Gemini Vision OCR", "Razorpay"],
    description:
      "Three-role pharmacy fulfillment OS pairing Gemini Vision OCR prescription parsing with mandatory human pharmacist verification gates for Schedule H medicines and atomic stock locking.",
    problem:
      "Automated medicine ordering platforms risk dispensing restricted Schedule H pharmaceuticals without verified clinical prescription review or concurrency-safe inventory locks.",
    solution:
      "Engineered a Patient, Pharmacist, and Rider workflow on Firebase Hosting + Firestore where Gemini OCR extracts line items, pharmacists must approve Schedule H prescriptions before Razorpay release, and atomic transactions prevent overselling.",
    architecture:
      "Patient Upload -> Gemini Vision OCR Parsing -> Pharmacist Verification Gate -> Atomic Firestore Stock Lock & Razorpay Settlement -> Live Rider Dispatch.",
    features: [
      "Gemini Vision OCR automated prescription line-item extraction",
      "Mandatory human-in-the-loop pharmacist Schedule H approval gate",
      "Concurrency-safe atomic Cloud Firestore inventory locking",
      "Razorpay settlement and live rider delivery status tracking",
    ],
    outcomes: [
      "Awarded 1st Prize at RIT Project Expo 2026",
      "Live deployment at medflix1.web.app (SDG 3, SDG 9)",
    ],
    sdgs: ["SDG 3", "SDG 9"],
    liveUrl: "https://medflix1.web.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/medflix.png",
    evidenceImage: "/evidence/project-expo-1st-prize.webp",
    databaseSchema: "Medicines (id, salt, scheduleH, stock) | Prescriptions (id, ocrLines, pharmacistUid, verified) | Orders (id, rxId, status)",
    flowDiagram: "Upload Rx -> Gemini OCR -> Pharmacist Gate -> Atomic Transaction Lock -> Rider Dispatch",
  },
  {
    id: "signify",
    title: "Signify : Offline Sign Language Recognition",
    subtitle: "97.07% ISL & 99.24% ASL Accuracy at 28.5 FPS In-Browser",
    track: "major-hackathon",
    category: "Applied Edge AI / Vision",
    period: "Sep 2026",
    organization: "Hack the Horizon 2.0 · KPR Institute",
    badge: "28.5 FPS Edge AI",
    featured: true,
    sortOrder: 7,
    tags: ["MediaPipe", "ExtraTrees", "Three.js", "6-Language TTS", "WASM"],
    techStack: ["React", "TypeScript", "MediaPipe WASM", "ExtraTrees Classifier", "Three.js", "Web Speech API"],
    description:
      "100% client-side offline sign language translator extracting 202-dimensional hand and face landmarks with 7-frame smoothing, 6-language speech synthesis, a Three.js 3D avatar, and SOS alerts.",
    problem:
      "Most gesture translators target only ASL, require costly hardware or cloud round-trips, and break in rural clinic and school reception counters lacking high-speed internet.",
    solution:
      "Built an offline MediaPipe WASM + ExtraTrees browser pipeline hitting 97.07% accuracy (97.01% Macro F1) across 61 ISL signs and 99.24% on 29 ASL signs at 28.5 FPS (13.2 ms latency), paired with a Three.js 3D signing avatar.",
    architecture:
      "Zero-backend inference loop: Webcam -> MediaPipe WASM Landmarks -> 202-Dim Feature Normalization -> ExtraTrees Classification (13.2ms) -> 7-Frame Smoother -> 6-Language TTS + 3D Avatar.",
    features: [
      "61 Indian Sign Language signs (97.07% accuracy, 97.01% Macro F1)",
      "29 ASL signs (99.24% accuracy) validated across 546 held-out videos",
      "28.5 FPS real-time execution at 13.2 ms latency without server calls",
      "Speech synthesis in English, Tamil, Hindi, Telugu, Kannada, Malayalam + SOS",
    ],
    outcomes: [
      "Validated cleanly on 546 held-out videos from 3,630 samples with zero leakage",
      "Live deployment at xforce-sign.web.app (SDG 10, SDG 3, SDG 9)",
    ],
    sdgs: ["SDG 10", "SDG 3", "SDG 9"],
    liveUrl: "https://xforce-sign.web.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/signify.png",
    evidenceImage: "/evidence/hack-the-horizon-2.webp",
    flowDiagram: "Webcam -> MediaPipe WASM (202-dim) -> ExtraTrees -> 7-Frame Smoother -> 3D Avatar + 6-Lang TTS",
  },
  {
    id: "faces-analytics",
    title: "FACES : Course Evaluation & AI Analytics",
    subtitle: "Four-Role NAAC/NBA Platform · Zero-Read Anonymity Architecture",
    track: "major-hackathon",
    category: "EdTech Governance / AI",
    period: "Oct 2026",
    organization: "CCS375 Web Technologies · RIT CSE",
    badge: "190 Students · 59 Courses",
    featured: true,
    sortOrder: 8,
    tags: ["React 18", "Firebase", "Gemini Flash", "Recharts", "Zero-Read Rules"],
    techStack: ["React 18", "Vite 6", "Cloud Firestore", "Firebase Auth", "Gemini Flash", "Recharts"],
    description:
      "Four-role NAAC and NBA course evaluation platform serving 190 students, 37 faculty, and 59 courses using decoupled atomic Cloud Firestore writes and Gemini Flash executive summaries.",
    problem:
      "Paper feedback surveys expose handwriting and waste resources, while standard online forms either capture student emails (breaking anonymity) or permit duplicate ballot stuffing.",
    solution:
      "Architected a Dual-Collection Decoupled NoSQL pattern (submissionRecords + anonymous feedbackResponses) committed atomically via Firestore writeBatch under zero-read rules, plus Gemini Flash NAAC/NBA reports.",
    architecture:
      "Four-role RBAC (Student, Teaching Faculty, HoD, Admin) backed by atomic decoupled Firestore batches, Recharts sentiment histograms, and Gemini Flash accreditation analytics.",
    features: [
      "Cryptographic student anonymity via decoupled atomic writeBatch",
      "Pre-seeded with Anna University R2021 (59 courses, 37 faculty, 190 students)",
      "Gemini Flash executive summaries for NAAC Criteria 2 & NBA Criteria 3/4",
      "Real-time Recharts Likert rating distributions and tone analytics",
    ],
    outcomes: [
      "Deployed live institutional portal at faces-001.web.app",
      "Validated single-submission enforcement without PII leakage (SDG 4, SDG 16)",
    ],
    sdgs: ["SDG 4", "SDG 16"],
    liveUrl: "https://faces-001.web.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/faces-analytics.png",
    databaseSchema: "submissionRecords (uid_courseId, timestamp) [zero-read] || feedbackResponses (courseId, scores, comments) [anonymous]",
    flowDiagram: "Auth Verified Student -> Atomic writeBatch (Tracking + Anonymous Response) -> Recharts + Gemini HoD Digest",
  },
  {
    id: "examseat-internship",
    title: "ExamSeat : Smart Seating & Fee Portal",
    subtitle: "AJ Solutions Internship · Cohort-Alternating Algorithm & PDFKit",
    track: "major-hackathon",
    category: "Institutional Systems",
    period: "Jun 2026",
    organization: "AJ Solutions, Sivakasi (Internship)",
    badge: "Internship Production Deploy",
    featured: false,
    sortOrder: 9,
    tags: ["React", "Express", "PostgreSQL", "JWT", "PDFKit"],
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT", "PDFKit", "xlsx"],
    description:
      "Production examination hall seating allocation and QR/UTR payment verification portal engineered during full-stack development internship at AJ Solutions.",
    problem:
      "Manual exam desk charting across multiple departments took hours, caused adjacent same-cohort seating conflicts, and slowed fee clearance verification.",
    solution:
      "Built a React + Express + PostgreSQL platform automating cohort-alternating seat assignment, Excel bulk ingestion, 3 PDFKit report engines (hall grids, invigilator charts, hall tickets), and QR/UTR payment clearance.",
    architecture:
      "JWT-authenticated REST API backed by normalized PostgreSQL tables (Users, Exams, Rooms, Students, Allocations) driving PDFKit & XLSX administrative reports.",
    features: [
      "Cohort-alternating malpractice-resistant seating algorithm",
      "Bulk XLSX spreadsheet import for student rosters and rooms",
      "Three PDFKit document engines: seating charts, invigilator slips & hall tickets",
      "Real-time QR/UTR exam fee verification workflow",
    ],
    outcomes: [
      "Deployed live at exam-seating-allocation-system.vercel.app",
      "Completed and certified during 3-week AJ Solutions internship (SDG 4, SDG 16)",
    ],
    sdgs: ["SDG 4", "SDG 16"],
    liveUrl: "https://exam-seating-allocation-system.vercel.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/examseat-internship.png",
    evidenceImage: "/evidence/aj-solutions-internship.webp",
    databaseSchema: "Users | Exams (date, session) | Rooms (rows, cols) | Students (regNo, dept, utrStatus) | Allocations (seat_row, seat_col)",
    flowDiagram: "XLSX Upload -> PostgreSQL Sync -> Cohort Alternating Solver -> PDFKit Hall Tickets",
  },
  {
    id: "virush-crafts",
    title: "Virush Crafts : Artisan Jewelry Store",
    subtitle: "Saree-Shade Matching Filter, Mehendi Bookings & UPI QR Checkout",
    track: "major-hackathon",
    category: "Artisan E-Commerce",
    period: "Oct 2026",
    organization: "Independent Full-Stack Build",
    badge: "Shade Filter + UPI QR",
    featured: false,
    sortOrder: 10,
    tags: ["Next.js", "Firebase", "E-Commerce", "UPI QR", "CMS"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase Firestore", "UPI QR Checkout"],
    description:
      "Handcrafted silk-thread jewelry and mehendi storefront pairing saree-shade color filtering with custom order briefs, appointment booking, and zero-fee UPI QR settlement.",
    problem:
      "Artisan creators spent hours exchanging DM photos to match custom bangle colors with saree shades and manually scheduling bridal mehendi dates.",
    solution:
      "Engineered a Next.js + Firebase storefront featuring live saree-shade color matching, bespoke hoop-art and jewelry briefs, booking slots, UPI QR payments, and CMS controls.",
    architecture:
      "Next.js storefront synced with Cloud Firestore inventory, custom swatch metadata, and instant UPI deep-link/QR checkout.",
    features: [
      "Interactive saree-shade palette matching filter",
      "Custom silk-thread jewelry & bridal mehendi slot booking",
      "Instant zero-commission UPI QR checkout flow",
      "DPDP consent and Firebase Firestore order CMS",
    ],
    outcomes: [
      "Deployed live at virush-crafts.web.app (SDG 8, SDG 12)",
    ],
    sdgs: ["SDG 8", "SDG 12"],
    liveUrl: "https://virush-crafts.web.app",
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/virush-crafts.png",
  },
  {
    id: "chizo-food-app",
    title: "Chizo : Smart Food Ordering Prototype",
    subtitle: "Team Codefusion Hackathon Build · Tech Pragna Season 3",
    track: "major-hackathon",
    category: "Hackathon Prototype",
    period: "May 2025",
    organization: "Learnlike & RIT (Tech Pragna S3)",
    badge: "Tech Pragna Season 3",
    featured: false,
    sortOrder: 11,
    tags: ["React", "Node.js", "REST API", "Food Tech"],
    techStack: ["React", "Node.js", "REST APIs", "AI Menu Filtering"],
    description:
      "Full-stack food ordering web prototype built with Team Codefusion at Tech Pragna Season 3 to connect regional kitchens with real-time order queue routing.",
    problem:
      "Small regional eateries faced fragmented messaging orders and poor digital visibility for daily menus.",
    solution:
      "Developed a responsive full-stack ordering flow with smart dish filtering, live order queue status transitions, and vendor dispatch coordination.",
    architecture:
      "Component-based React storefront communicating with Node.js REST endpoints for real-time kitchen queue state.",
    features: [
      "AI-assisted dish discovery and smart category filtering",
      "Real-time vendor order acceptance and dispatch queue",
      "Mobile-first rapid checkout prototype",
    ],
    outcomes: [
      "Built and pitched with Team Codefusion at Tech Pragna Season 3 (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/chizo-food-app.jpg",
    evidenceImage: "/evidence/tech-pragna-s3.webp",
  },

  // 6 CORE ACADEMIC FOUNDATIONS
  {
    id: "selenium-library-qa",
    title: "Automated QA : Digital Library Suite",
    subtitle: "IEEE 829 Test Specification & 15-Case Selenium POM Framework",
    track: "academic-foundation",
    category: "Software Testing",
    period: "Oct 2026",
    organization: "CCS366 Software Testing & Automation",
    featured: false,
    sortOrder: 12,
    tags: ["Java", "Selenium", "TestNG", "IEEE 829", "POM"],
    techStack: ["Java", "Selenium WebDriver", "TestNG", "Page Object Model", "IEEE 829"],
    description:
      "Formal automated regression testing framework verifying catalog search, circulation state, and authentication flows for a Digital Library portal using Page Object Model.",
    problem:
      "Manual regression verification across login, book issue/return workflows, and validation boundaries risked missed defects across releases.",
    solution:
      "Authored an IEEE 829 test specification and engineered a 15-case Page Object Model regression suite using Selenium WebDriver and TestNG assertions.",
    architecture:
      "Modular Java Page Objects decoupled cleanly from TestNG parameterized test suites producing deterministic HTML execution reports.",
    features: [
      "IEEE 829 test plan and traceability documentation",
      "15 end-to-end automated Selenium browser assertions",
      "Maintainable Java Page Object Model (POM) layer",
    ],
    outcomes: [
      "Completed CCS366 Software Testing engineering milestone (SDG 4, SDG 9)",
    ],
    sdgs: ["SDG 4", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/selenium-library-qa.jpg",
  },
  {
    id: "cardiovascular-ml",
    title: "Cardiovascular Disease Risk Predictor",
    subtitle: "Scikit-Learn Clinical Risk Pipeline & Flask Web Interface",
    track: "academic-foundation",
    category: "Machine Learning",
    period: "May 2026",
    organization: "CS3491 Artificial Intelligence & ML",
    featured: false,
    sortOrder: 13,
    tags: ["Python", "Scikit-Learn", "Flask", "Pandas"],
    techStack: ["Python", "Scikit-Learn", "Flask", "Pandas", "NumPy"],
    description:
      "Machine learning screening application classifying cardiovascular risk probability from clinical patient markers via a validated Python Flask interface.",
    problem:
      "Early preventive cardiovascular risk triage requires accessible clinical decision support around routine vital parameters.",
    solution:
      "Cleaned clinical dataset features, trained and cross-validated a Scikit-Learn classification model, and deployed an interactive Flask prediction interface.",
    architecture:
      "Serialized Scikit-Learn model pipeline loaded into a Flask REST endpoint validating clinical inputs before returning risk score breakdowns.",
    features: [
      "Median-imputed clinical preprocessing & feature normalization",
      "Real-time Flask probability scoring portal",
      "Feature importance risk breakdown",
    ],
    outcomes: [
      "Completed CS3491 AI & Machine Learning evaluation (SDG 3, SDG 9)",
    ],
    sdgs: ["SDG 3", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/cardiovascular-ml.jpg",
  },
  {
    id: "client-inventory-dbms",
    title: "Centralized Client & Inventory DBMS",
    subtitle: "3NF Relational Database Schema with Transactional CRUD",
    track: "academic-foundation",
    category: "Database Systems",
    period: "Apr 2026",
    organization: "CS3481 Database Management Systems Lab",
    featured: false,
    sortOrder: 14,
    tags: ["SQL", "MySQL", "Normalization", "ER Modeling"],
    techStack: ["SQL", "MySQL", "ER Diagrams", "3NF Schema"],
    description:
      "Normalized relational DBMS integrating client registries, project timelines, invoice transactions, and warehouse inventory tracking with strict foreign-key constraints.",
    problem:
      "Small service businesses tracking stock and client billing across unlinked sheets suffered update anomalies and stock mismatch errors.",
    solution:
      "Designed a Third Normal Form (3NF) ER schema enforcing foreign-key referential integrity and transactional CRUD views.",
    architecture:
      "Relational SQL tables connecting Clients, Projects, Inventory Items, and Transactions with indexed joins.",
    features: [
      "1NF, 2NF, and 3NF normalized ER relational schema",
      "Atomic transactional inventory deductions on billing",
    ],
    outcomes: [
      "CS3481 Database Management Systems Lab capstone (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/client-inventory-dbms.jpg",
  },
  {
    id: "course-grading-java",
    title: "Course Enrollment & Grading System",
    subtitle: "Java OOP Academic Registry & Automated Credit GPA Engine",
    track: "academic-foundation",
    category: "Java OOP",
    period: "Nov 2025",
    organization: "CS3381 Object Oriented Programming Lab",
    featured: false,
    sortOrder: 15,
    tags: ["Java", "OOP", "Collections"],
    techStack: ["Java", "Object-Oriented Design", "Collections API"],
    description:
      "Encapsulated Java application automating student registration, course prerequisite validation, grade entry, and credit-weighted GPA computation.",
    problem:
      "Manual course credit weight calculations and spreadsheet grade entry created clerical rounding errors.",
    solution:
      "Implemented clean Java OOP class hierarchies, custom exception handling, and automated credit-weighted GPA reporting.",
    architecture:
      "Domain entities (Student, Course, Enrollment, GradeBook) managed through Java Collections and strict encapsulation.",
    features: [
      "Automated student & semester course registration",
      "Credit-weighted SGPA/CGPA computation engine",
    ],
    outcomes: [
      "CS3381 Object Oriented Programming Lab submission (SDG 4, SDG 9)",
    ],
    sdgs: ["SDG 4", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/course-grading-java.jpg",
  },
  {
    id: "vielims-c-library",
    title: "Library Management System (ViELiMS)",
    subtitle: "C Binary File-Handling Catalog & Record Search Utility",
    track: "academic-foundation",
    category: "Systems Programming",
    period: "May 2025",
    organization: "CS3271 Programming in C Lab",
    featured: false,
    sortOrder: 16,
    tags: ["C", "Binary File I/O", "CLI"],
    techStack: ["C", "Binary File Streams", "Struct Serialization"],
    description:
      "High-speed C console utility using structured binary file streams to catalog, search, update, and compact library book inventory records.",
    problem:
      "Physical paper library ledgers slowed book lookup and damaged inventory accuracy.",
    solution:
      "Built deterministic C binary struct serialization supporting rapid sequential/ID search and safe record deletion compaction.",
    architecture:
      "Modular C command-line engine reading and rewriting binary `.dat` struct blocks cleanly.",
    features: [
      "Binary file struct serialization and indexed search",
      "Safe record updates and deletion compaction",
    ],
    outcomes: [
      "CS3271 C Programming Lab milestone (SDG 4, SDG 9)",
    ],
    sdgs: ["SDG 4", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/vielims-c-library.jpg",
  },
  {
    id: "restaurant-tkinter",
    title: "Restaurant Management System",
    subtitle: "Python Tkinter Desktop Ordering, Promo & Tax Billing GUI",
    track: "academic-foundation",
    category: "Desktop GUI",
    period: "Jan 2025",
    organization: "GE3171 Python Programming Lab",
    featured: false,
    sortOrder: 17,
    tags: ["Python", "Tkinter", "GUI"],
    techStack: ["Python", "Tkinter", "Event-Driven UI"],
    description:
      "Desktop GUI ordering and billing system automating customer auth, categorized menu browsing, promo validation, GST tax calculation, and feedback capture.",
    problem:
      "Manual paper food tickets introduced billing math errors and lacked structured customer feedback storage.",
    solution:
      "Engineered a multi-screen Tkinter desktop portal handling customer sign-in, categorized order carts, promo codes, tax calculation, and receipt generation.",
    architecture:
      "Event-driven Python Tkinter frame state machine persisting order receipts and customer ratings.",
    features: [
      "Categorized menu selection with promo discount validation",
      "Automated GST tax billing and receipt export",
      "Customer rating feedback capture module",
    ],
    outcomes: [
      "GE3171 First-Semester Python Lab capstone (SDG 8, SDG 9)",
    ],
    sdgs: ["SDG 8", "SDG 9"],
    githubUrl: "https://github.com/rcbezhil18",
    previewImage: "/projects/restaurant-tkinter.jpg",
  },
];

export const SKILLS_SEED: SkillItem[] = [
  // Languages
  { id: "sk-java", name: "Java (NPTEL Elite Silver 83% + DSA 78%)", category: "languages", categoryLabel: "Languages", proficiency: 92, levelLabel: "Certified", years: "3 Years", sortOrder: 1 },
  { id: "sk-ts", name: "TypeScript & JavaScript (ES2024)", category: "languages", categoryLabel: "Languages", proficiency: 90, levelLabel: "Production", years: "2+ Years", sortOrder: 2 },
  { id: "sk-sql", name: "SQL (HackerRank Advanced)", category: "languages", categoryLabel: "Languages", proficiency: 90, levelLabel: "Certified", years: "2+ Years", sortOrder: 3 },
  { id: "sk-python", name: "Python (SWAYAM IITM AI/ML 92%)", category: "languages", categoryLabel: "Languages", proficiency: 86, levelLabel: "Certified", years: "2 Years", sortOrder: 4 },
  { id: "sk-c", name: "C / HTML5 / CSS3", category: "languages", categoryLabel: "Languages", proficiency: 88, levelLabel: "Core", years: "2.5 Years", sortOrder: 5 },

  // Frontend & Spatial 3D
  { id: "sk-nextjs", name: "Next.js 16 & React 19", category: "frontend-3d", categoryLabel: "Frontend & Spatial 3D", proficiency: 93, levelLabel: "Production", years: "2 Years", sortOrder: 6 },
  { id: "sk-tailwind", name: "Tailwind CSS v4 & Design Systems", category: "frontend-3d", categoryLabel: "Frontend & Spatial 3D", proficiency: 92, levelLabel: "Production", years: "2 Years", sortOrder: 7 },
  { id: "sk-three", name: "Three.js / R3F / GSAP / Motion", category: "frontend-3d", categoryLabel: "Frontend & Spatial 3D", proficiency: 85, levelLabel: "Advanced", years: "1.5 Years", sortOrder: 8 },
  { id: "sk-tanstack", name: "TanStack Start, Vite & Shopify API", category: "frontend-3d", categoryLabel: "Frontend & Spatial 3D", proficiency: 85, levelLabel: "Production", years: "1 Year", sortOrder: 9 },
  { id: "sk-recharts", name: "Recharts & Interactive Telemetry", category: "frontend-3d", categoryLabel: "Frontend & Spatial 3D", proficiency: 84, levelLabel: "Applied", years: "1 Year", sortOrder: 10 },

  // Backend, Cloud & Databases
  { id: "sk-firebase", name: "Firebase (Firestore, Auth, Hosting)", category: "backend-cloud", categoryLabel: "Backend & Cloud", proficiency: 94, levelLabel: "Production", years: "2 Years", sortOrder: 11 },
  { id: "sk-node", name: "Node.js, Express & REST APIs", category: "backend-cloud", categoryLabel: "Backend & Cloud", proficiency: 88, levelLabel: "Internship", years: "2 Years", sortOrder: 12 },
  { id: "sk-postgres", name: "PostgreSQL & Relational 3NF Design", category: "backend-cloud", categoryLabel: "Backend & Cloud", proficiency: 89, levelLabel: "Production", years: "2 Years", sortOrder: 13 },
  { id: "sk-mongo", name: "MongoDB & Zod Schema Validation", category: "backend-cloud", categoryLabel: "Backend & Cloud", proficiency: 84, levelLabel: "Certified", years: "1.5 Years", sortOrder: 14 },

  // Applied AI & Vision
  { id: "sk-mediapipe", name: "MediaPipe WASM & ExtraTrees ML", category: "applied-ai", categoryLabel: "Applied AI & Vision", proficiency: 88, levelLabel: "Deployed", years: "1 Year", sortOrder: 15 },
  { id: "sk-gemini", name: "Gemini API (Flash, Vision OCR)", category: "applied-ai", categoryLabel: "Applied AI & Vision", proficiency: 90, levelLabel: "Production", years: "1 Year", sortOrder: 16 },
  { id: "sk-sklearn", name: "Scikit-Learn, Pandas & NumPy", category: "applied-ai", categoryLabel: "Applied AI & Vision", proficiency: 84, levelLabel: "Applied", years: "1.5 Years", sortOrder: 17 },
  { id: "sk-prompt", name: "Prompt Engineering & AI Workflows", category: "applied-ai", categoryLabel: "Applied AI & Vision", proficiency: 88, levelLabel: "Certified", years: "1.5 Years", sortOrder: 18 },

  // Security, QA & Automation
  { id: "sk-ctf", name: "Endpoint Security & CTF Analysis", category: "security-qa", categoryLabel: "Security, QA & Automation", proficiency: 86, levelLabel: "1st Prize", years: "1.5 Years", sortOrder: 19 },
  { id: "sk-selenium", name: "Selenium WebDriver + TestNG (POM)", category: "security-qa", categoryLabel: "Security, QA & Automation", proficiency: 83, levelLabel: "Applied", years: "1 Year", sortOrder: 20 },
  { id: "sk-celonis", name: "Celonis Process Intelligence & Flows", category: "security-qa", categoryLabel: "Security, QA & Automation", proficiency: 86, levelLabel: "Rising Star", years: "1 Year", sortOrder: 21 },
  { id: "sk-devops", name: "Git, GitHub Actions, Docker & Linux", category: "security-qa", categoryLabel: "Security, QA & Automation", proficiency: 88, levelLabel: "Daily", years: "2.5 Years", sortOrder: 22 },
];

export const CERTIFICATIONS_SEED: CertificationItem[] = [
  { id: "cert-01-nptel-dsa-java", sNo: 1, title: "Data Structure and Algorithms using Java (Elite, 78%)", issuer: "NPTEL (IIT Kharagpur / SWAYAM)", period: "Jul - Oct 2026", duration: "12 Weeks", scoreOrLevel: "Elite · 78%", group: "nptel-swayam", sdgs: ["SDG 4", "SDG 9"], justification: "Builds algorithmic efficiency and data-structure engineering mastery for scalable systems.", pdfUrl: "/certificates/nptel-dsa-java.pdf", sortOrder: 1 },
  { id: "cert-02-nptel-java", sNo: 2, title: "Programming In Java (Elite Silver, 83%)", issuer: "NPTEL (IIT Kharagpur / SWAYAM)", period: "Jul - Oct 2025", duration: "12 Weeks", scoreOrLevel: "Elite Silver · 83%", group: "nptel-swayam", sdgs: ["SDG 4", "SDG 8"], justification: "Develops strong object-oriented Java engineering proficiency.", previewImage: "/certificates/nptel-java-silver.webp", sortOrder: 2 },
  { id: "cert-03-swayam-aiml", sNo: 3, title: "AI_ML using Python (NCrF Level 4.5, 92%)", issuer: "SWAYAM Plus (IITM Pravartak)", period: "Jul 2026", duration: "Proctored (12-07-2026)", scoreOrLevel: "92% Proctored", group: "nptel-swayam", sdgs: ["SDG 4", "SDG 9"], justification: "Validates accredited Python machine learning engineering under proctored assessment.", previewImage: "/certificates/swayam-aiml-python.webp", sortOrder: 3 },
  { id: "cert-04-coursera-cloud", sNo: 4, title: "Cloud Computing Foundations", issuer: "Duke University (Coursera)", period: "Oct 2026", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 9", "SDG 12"], justification: "Teaches resilient cloud architecture, IAM, and scalable deployment principles.", pdfUrl: "/certificates/coursera-duke-cloud.pdf", sortOrder: 4 },
  { id: "cert-05-google-debugging", sNo: 5, title: "Troubleshooting and Debugging Techniques", issuer: "Google (Coursera)", period: "Aug 2025", duration: "Online Course", group: "dev-dsa", sdgs: ["SDG 8", "SDG 9"], justification: "Strengthens systematic root-cause diagnostics and production system debugging.", previewImage: "/certificates/coursera-google-debugging.webp", sortOrder: 5 },
  { id: "cert-06-aws-genai", sNo: 6, title: "AWS Certified Generative AI Developer (AIP-C01) Prep", issuer: "LinkedIn Learning", period: "Jun 2026", duration: "30h 16m", group: "cloud-ai", sdgs: ["SDG 8", "SDG 9"], justification: "Advances cloud-native generative AI engineering and deployment skills.", previewImage: "/certificates/linkedin-aws-genai.webp", sortOrder: 6 },
  { id: "cert-07-db-foundations", sNo: 7, title: "Database Foundations: Intro to Databases", issuer: "LinkedIn Learning", period: "May 2026", duration: "6.6 CPE hrs", group: "dev-dsa", sdgs: ["SDG 4", "SDG 9"], justification: "Establishes relational modeling and normalization principles.", previewImage: "/certificates/linkedin-db-foundations.webp", sortOrder: 7 },
  { id: "cert-08-java-se11", sNo: 8, title: "Java SE 11 Developer (1Z0-819) Cert Prep", issuer: "LinkedIn Learning", period: "May 2025", duration: "18h 5m", group: "dev-dsa", sdgs: ["SDG 4", "SDG 8"], justification: "Reinforces enterprise Java development competencies.", previewImage: "/certificates/linkedin-java-se11.webp", sortOrder: 8 },
  { id: "cert-09-ms-pm", sNo: 9, title: "Career Essentials in Project Management", issuer: "Microsoft & LinkedIn Learning", period: "May 2025", duration: "15h 12m", group: "enterprise-automation", sdgs: ["SDG 8", "SDG 9"], justification: "Develops agile delivery, scoping, and team engineering leadership.", previewImage: "/certificates/linkedin-ms-pm.webp", sortOrder: 9 },
  { id: "cert-10-celonis-rising-star", sNo: 10, title: "Process Intelligence Rising Star - Automation", issuer: "Celonis Academy", period: "Dec 2026", duration: "Online Cert", scoreOrLevel: "Intermediate", group: "enterprise-automation", sdgs: ["SDG 9", "SDG 8"], justification: "Validates applied mastery of process intelligence and Action Flow automation.", pdfUrl: "/certificates/celonis-rising-star.pdf", sortOrder: 10 },
  { id: "cert-11-hackerrank-sql", sNo: 11, title: "SQL (Advanced) Skill Certification", issuer: "HackerRank", period: "Mar 2026", duration: "Skill Test", scoreOrLevel: "Advanced", group: "dev-dsa", sdgs: ["SDG 4", "SDG 9"], justification: "Validates complex window queries, joins, and database optimization.", previewImage: "/certificates/hackerrank-sql-advanced.webp", sortOrder: 11 },
  { id: "cert-12-hackerrank-ps-int", sNo: 12, title: "Problem Solving (Intermediate) Skill Certification", issuer: "HackerRank", period: "Sep 2025", duration: "Skill Test", scoreOrLevel: "Intermediate", group: "dev-dsa", sdgs: ["SDG 4", "SDG 8"], justification: "Demonstrates algorithmic reasoning under timed technical constraints.", previewImage: "/certificates/hackerrank-ps-intermediate.webp", sortOrder: 12 },
  { id: "cert-13-hackerrank-ps-basic", sNo: 13, title: "Problem Solving (Basic) Skill Certification", issuer: "HackerRank", period: "Sep 2025", duration: "Skill Test", scoreOrLevel: "Basic", group: "dev-dsa", sdgs: ["SDG 4", "SDG 8"], justification: "Certifies core problem decomposition and programming fluency.", previewImage: "/certificates/hackerrank-ps-basic.webp", sortOrder: 13 },
  { id: "cert-14-infosys-applied-genai", sNo: 14, title: "Applied Generative AI Certification", issuer: "Infosys Springboard", period: "Mar 2026", duration: "Certification Path", group: "cloud-ai", sdgs: ["SDG 4", "SDG 9"], justification: "Builds applied generative AI workflows and responsible model integration.", pdfUrl: "/certificates/infosys-applied-genai.pdf", sortOrder: 14 },
  { id: "cert-15-infosys-ai-se", sNo: 15, title: "AI-first Software Engineering", issuer: "Infosys Springboard", period: "Mar 2026", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 9"], justification: "Integrates AI tooling into modern software engineering lifecycles.", pdfUrl: "/certificates/infosys-ai-first-se.pdf", sortOrder: 15 },
  { id: "cert-16-infosys-prompt", sNo: 16, title: "Prompt Engineering", issuer: "Infosys Springboard", period: "Mar 2026", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 4", "SDG 9"], justification: "Develops structured prompt design patterns for reliable LLM inference.", pdfUrl: "/certificates/infosys-prompt-eng.pdf", sortOrder: 16 },
  { id: "cert-17-infosys-gpt3", sNo: 17, title: "OpenAI GPT-3 for Developers", issuer: "Infosys Springboard", period: "Mar 2026", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 9"], justification: "Covers API-driven language model integration into software products.", pdfUrl: "/certificates/infosys-openai-gpt3.pdf", sortOrder: 17 },
  { id: "cert-18-infosys-gpt-intro", sNo: 18, title: "Introduction to OpenAI GPT Models", issuer: "Infosys Springboard", period: "Mar 2026", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 4", "SDG 9"], justification: "Builds foundational understanding of transformer architectures.", pdfUrl: "/certificates/infosys-openai-gpt.pdf", sortOrder: 18 },
  { id: "cert-19-cisco-endpoint", sNo: 19, title: "Endpoint Security", issuer: "Cisco Networking Academy", period: "Aug 2026", duration: "Online Course", group: "enterprise-automation", sdgs: ["SDG 9", "SDG 16"], justification: "Trains in defending network endpoints and hardening institutional infrastructure.", pdfUrl: "/certificates/cisco-endpoint-security.pdf", sortOrder: 19 },
  { id: "cert-20-mongodb-basics", sNo: 20, title: "MongoDB Basics for Students", issuer: "MongoDB, Inc.", period: "Jul 2026", duration: "Skill Cert", group: "dev-dsa", sdgs: ["SDG 4", "SDG 9"], justification: "Develops NoSQL document database modeling and aggregation skills.", pdfUrl: "/certificates/mongodb-basics.pdf", sortOrder: 20 },
  { id: "cert-21-celonis-action-flows", sNo: 21, title: "Build Action Flows (Intermediate)", issuer: "Celonis Academy", period: "Dec 2026", duration: "6 Hours", group: "enterprise-automation", sdgs: ["SDG 9"], justification: "Configures automated Action Flows integrating HTTP requests and webhooks.", sortOrder: 21 },
  { id: "cert-22-celonis-pa-concepts", sNo: 22, title: "Process Automation Concepts (Intermediate)", issuer: "Celonis Academy", period: "Dec 2026", duration: "Online Course", group: "enterprise-automation", sdgs: ["SDG 9", "SDG 8"], justification: "Covers API, iPaaS, RPA, and human-in-the-loop automation strategies.", sortOrder: 22 },
  { id: "cert-23-celonis-value", sNo: 23, title: "Deliver Business Value with Celonis (Intermediate)", issuer: "Celonis Academy", period: "Dec 2026", duration: "5.5 Hours", group: "enterprise-automation", sdgs: ["SDG 8", "SDG 9"], justification: "Applies process mining root-cause analysis to operational improvements.", sortOrder: 23 },
  { id: "cert-24-celonis-demos", sNo: 24, title: "Create and Deliver Demos (Intermediate)", issuer: "Celonis Academy", period: "Dec 2026", duration: "1.5 Hours", group: "enterprise-automation", sdgs: ["SDG 8", "SDG 9"], justification: "Builds KPI dashboards and analytics demonstrations.", sortOrder: 24 },
  { id: "cert-25-celonis-pi-fund", sNo: 25, title: "Process Intelligence Fundamentals", issuer: "Celonis Academy", period: "Dec 2026", duration: "Online Course", group: "enterprise-automation", sdgs: ["SDG 9"], justification: "Applies process intelligence inside Celonis Views.", sortOrder: 25 },
  { id: "cert-26-celonis-pa-basics", sNo: 26, title: "Process Automation Basics", issuer: "Celonis Academy", period: "Dec 2026", duration: "Online Course", group: "enterprise-automation", sdgs: ["SDG 9"], justification: "Builds foundational Action Flow automations.", sortOrder: 26 },
  { id: "cert-27-celonis-foundations", sNo: 27, title: "Celonis Foundations", issuer: "Celonis Academy", period: "Dec 2026", duration: "1 Hour", group: "enterprise-automation", sdgs: ["SDG 4", "SDG 9"], justification: "Introduces core process mining and enterprise automation concepts.", sortOrder: 27 },
  { id: "cert-28-fcc-frontend", sNo: 28, title: "Front End Development Libraries", issuer: "freeCodeCamp", period: "Jul 2025", duration: "~300 hrs", group: "dev-dsa", sdgs: ["SDG 4", "SDG 9"], justification: "Develops component-based React UI engineering capabilities.", previewImage: "/certificates/freecodecamp-frontend.webp", sortOrder: 28 },
  { id: "cert-29-fcc-js-algo", sNo: 29, title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", period: "Jul 2025", duration: "~300 hrs", group: "dev-dsa", sdgs: ["SDG 4", "SDG 8"], justification: "Strengthens JavaScript algorithms for full-stack development.", sortOrder: 29 },
  { id: "cert-30-fcc-rwd", sNo: 30, title: "Responsive Web Design", issuer: "freeCodeCamp", period: "Dec 2024", duration: "~300 hrs", group: "dev-dsa", sdgs: ["SDG 4", "SDG 10"], justification: "Teaches semantic HTML and accessible multi-device CSS design.", sortOrder: 30 },
  { id: "cert-31-gl-python", sNo: 31, title: "Python Fundamentals for Beginners", issuer: "Great Learning Academy", period: "Nov 2024", duration: "Online Course", group: "nptel-swayam", sdgs: ["SDG 4"], justification: "Establishes core Python programming literacy.", previewImage: "/certificates/greatlearning-python.webp", sortOrder: 31 },
  { id: "cert-32-simplilearn-genai", sNo: 32, title: "Introduction to Generative AI", issuer: "Simplilearn SkillUP (Google Cloud)", period: "Dec 2024", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 4", "SDG 9"], justification: "Introduces generative AI and Google Cloud AI tooling.", previewImage: "/certificates/simplilearn-genai.webp", sortOrder: 32 },
  { id: "cert-33-simplilearn-ml", sNo: 33, title: "Machine Learning", issuer: "Simplilearn SkillUP", period: "Dec 2024", duration: "Online Course", group: "cloud-ai", sdgs: ["SDG 4", "SDG 9"], justification: "Covers supervised and unsupervised ML fundamentals.", previewImage: "/certificates/simplilearn-ml.webp", sortOrder: 33 },
  { id: "cert-34-simplilearn-python", sNo: 34, title: "Python for Beginners", issuer: "Simplilearn SkillUP", period: "Nov 2024", duration: "Online Course", group: "nptel-swayam", sdgs: ["SDG 4"], justification: "Builds foundational Python scripting fluency.", previewImage: "/certificates/simplilearn-python.webp", sortOrder: 34 },
  { id: "ws-01-leap-arduino", sNo: 35, title: "LEAP Bootcamps (Reverse Engineering & Arduino)", issuer: "LEAP (IITM Incubation Cell) & RIT", period: "Sep 2024", duration: "3 Days", group: "workshop", sdgs: ["SDG 4", "SDG 9"], justification: "Embedded microcontroller prototyping and hardware reverse engineering.", sortOrder: 35 },
  { id: "ws-02-ar-markers", sNo: 36, title: "AR Markers in Action: From Basics to Products", issuer: "RIT GeeksforGeeks & CSE", period: "Mar 2025", duration: "Workshop", group: "workshop", sdgs: ["SDG 4", "SDG 9"], justification: "Augmented reality marker tracking and product prototyping.", sortOrder: 36 },
  { id: "ws-03-lmes-ds", sNo: 37, title: "Data Science and Machine Learning Workshop", issuer: "LMES & Uptor", period: "Sep 2025", duration: "3 Hours", group: "workshop", sdgs: ["SDG 4", "SDG 9"], justification: "Hands-on data science workflows and model evaluation.", previewImage: "/certificates/workshop-lmes-datascience.webp", sortOrder: 37 },
  { id: "ws-04-dsa-rt", sNo: 38, title: "From Theory to Practice: Real-Time DSA", issuer: "Dept. of IT & IE(I)-IT, RIT", period: "Sep 2025", duration: "Workshop", group: "workshop", sdgs: ["SDG 4", "SDG 9"], justification: "Applying data structures and algorithms to production software.", previewImage: "/certificates/workshop-rit-dsa.webp", sortOrder: 38 },
  { id: "ws-05-career-pbc", sNo: 39, title: "Career Roadmap: Product-Based Companies", issuer: "Dept. of CSE & RIT IEEE", period: "Dec 2025", duration: "Workshop", group: "workshop", sdgs: ["SDG 4", "SDG 8"], justification: "Technical interview preparation and DSA career strategy.", previewImage: "/certificates/workshop-rit-career.webp", sortOrder: 39 },
  { id: "mem-01-ieee", sNo: 40, title: "IEEE & IEEE Computer Society Student Member", issuer: "IEEE Podhigai Subsection (#102259844)", period: "2026", duration: "Annual Member", scoreOrLevel: "Member #102259844", group: "membership", sdgs: ["SDG 4", "SDG 9", "SDG 17"], justification: "Active student member advancing ethical computing and open technical engineering.", previewImage: "/evidence/ieee-membership.webp", sortOrder: 40 },
];

export const EXPERIENCE_SEED: ExperienceItem[] = [
  {
    id: "exp-freelance-client-systems",
    type: "leadership",
    title: "Freelance Full-Stack Web Developer (5 Live Client Systems)",
    organization: "Independent Production Deployments",
    location: "Sivakasi / Coimbatore / Madurai, India",
    period: "Sep 2026 - Dec 2026",
    highlight: "5 Live Commercial Platforms · 93+ Mobile / 95+ Desktop PageSpeed",
    description:
      "Delivered five live commercial client platforms (alamaari.in, annapoornamithai.in, crackersfalls.in, rbksivakasi.in, amirthamdoc.in) using Next.js 16, React 19, TypeScript, TanStack Start, Three.js, Shopify API, and Cloud Firestore with hardened security rules, CMS consoles, bilingual 234+ item catalogs, jsPDF billing, and WhatsApp CRM sync.",
    skills: ["Next.js 16", "React 19", "Firebase", "Shopify API", "Three.js", "jsPDF"],
    sdgs: ["SDG 8", "SDG 9"],
    sortOrder: 1,
  },
  {
    id: "exp-aj-solutions",
    type: "internship",
    title: "Full Stack Development Intern",
    organization: "AJ Solutions",
    location: "Sivakasi, Tamil Nadu",
    period: "05 Jun 2026 - 25 Jun 2026",
    highlight: "Shipped Production ExamSeat Platform",
    description:
      "Engineered and deployed ExamSeat (exam-seating-allocation-system.vercel.app), an institutional exam seating and QR/UTR fee verification platform built with React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, JWT, PDFKit (3 report generators), and Excel bulk ingestion.",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "JWT", "PDFKit", "xlsx"],
    sdgs: ["SDG 4", "SDG 8", "SDG 9"],
    evidenceImage: "/evidence/aj-solutions-internship.webp",
    liveUrl: "https://exam-seating-allocation-system.vercel.app",
    sortOrder: 2,
  },
  {
    id: "exp-be-cse",
    type: "education",
    title: "B.E. in Computer Science and Engineering",
    organization: "Ramco Institute of Technology (Autonomous)",
    location: "Rajapalayam, Tamil Nadu",
    period: "Aug 2024 - May 2028",
    highlight: "3rd Year · CGPA 7.57 · Reg 953624104043",
    description:
      "Undergraduate engineering curriculum covering Data Structures & Algorithms, Database Management Systems, Computer Networks, Operating Systems, Software Testing, and AI/ML. Active member of IEEE, IEEE CS (#102259844), CSI, ISTE, and RIT-CLUSTRA.",
    skills: ["Java DSA", "DBMS", "Web Technologies", "OS", "AI/ML", "Networks"],
    sdgs: ["SDG 4", "SDG 9"],
    sortOrder: 3,
  },
  {
    id: "exp-cipher-carnival",
    type: "hackathon",
    title: "Cipher Carnival Capture The Flag (CTF)",
    organization: "Dept. of CSE, RIT & RIT Clustra",
    location: "Rajapalayam, Tamil Nadu",
    period: "23 - 27 Jul 2026",
    highlight: "1st Prize Winner (Rs. 1,500 Cash Prize) · Team Archway_Attackers",
    description:
      "Secured First Place in cybersecurity Capture The Flag competition solving web exploitation, cryptography, and vulnerability assessment challenges.",
    skills: ["Cybersecurity", "CTF Exploitation", "Network Forensics"],
    sdgs: ["SDG 9", "SDG 16"],
    evidenceImage: "/evidence/ctf-1st-prize-cert.webp",
    sortOrder: 4,
  },
  {
    id: "exp-project-expo",
    type: "competition",
    title: "RIT Project Expo 2026 : Medflix",
    organization: "Dept. of CSE & RIT-CSI Student Chapter",
    location: "Rajapalayam, Tamil Nadu",
    period: "15 Sep 2026",
    highlight: "1st Prize Winner",
    description:
      "Won First Prize demonstrating Medflix, a three-role pharmacy fulfillment OS pairing Gemini Vision OCR with mandatory pharmacist prescription verification and atomic stock locks.",
    skills: ["React 19", "Firebase", "Gemini OCR", "Razorpay"],
    sdgs: ["SDG 3", "SDG 9"],
    evidenceImage: "/evidence/project-expo-trophies.webp",
    liveUrl: "https://medflix1.web.app",
    sortOrder: 5,
  },
  {
    id: "exp-hack-horizon",
    type: "hackathon",
    title: "Hack the Horizon 2.0 (24-Hr Hackathon)",
    organization: "KPR Institute of Engineering & Technology · IEEE CIS",
    location: "Coimbatore, Tamil Nadu",
    period: "24 - 25 Sep 2026",
    highlight: "Built Signify Offline ISL/ASL Translator",
    description:
      "Built Signify (HTH-CV-09), an offline browser MediaPipe + ExtraTrees + Three.js translator recognizing 61 ISL (97.07%) and 29 ASL (99.24%) signs at 28.5 FPS with 6-language speech synthesis.",
    skills: ["MediaPipe WASM", "ExtraTrees", "Three.js", "Edge AI"],
    sdgs: ["SDG 10", "SDG 3", "SDG 9"],
    evidenceImage: "/evidence/hack-the-horizon-2.webp",
    liveUrl: "https://xforce-sign.web.app",
    sortOrder: 6,
  },
  {
    id: "exp-webxr-peer-teaching",
    type: "peer-teaching",
    title: "Technical Resource Support : National WebXR Workshop",
    organization: "RIT IEEE CS, GFG & XR R&D Center",
    location: "Rajapalayam, Tamil Nadu",
    period: "19 - 21 Feb 2026",
    highlight: "National-Level Workshop Peer Mentor",
    description:
      "Mentored undergraduate participants during hands-on WebXR and A-Frame 3D spatial web labs at the 'Immersive Web Futures' national workshop and hackathon.",
    skills: ["WebXR", "A-Frame", "Technical Mentoring"],
    sdgs: ["SDG 4", "SDG 9", "SDG 17"],
    sortOrder: 7,
  },
  {
    id: "exp-club-leadership",
    type: "leadership",
    title: "Student Coordinator : Code Sprint 2026 & Debugging",
    organization: "CSI RIT, ISTE RIT & RIT CLUSTRA",
    location: "Rajapalayam, Tamil Nadu",
    period: "Sep 2025 - Jul 2026",
    highlight: "Organized Two Institutional Coding Contests",
    description:
      "Coordinated 'Code Sprint 2026' (Two-Round DSA Contest) and 'Rapid Fire Debugging' to elevate algorithmic and placement readiness across CSE cohorts.",
    skills: ["Event Coordination", "DSA Problem Setting", "Debugging"],
    sdgs: ["SDG 4", "SDG 8", "SDG 9"],
    sortOrder: 8,
  },
  {
    id: "exp-hsc",
    type: "education",
    title: "Higher Secondary Certificate (12th Grade)",
    organization: "Tamil Nadu State Board",
    location: "Tamil Nadu, India",
    period: "May 2023",
    highlight: "84.5% Aggregate",
    description:
      "Graduated with 84.5% specializing in Computer Science, Mathematics, Physics, and Chemistry.",
    skills: ["Computer Science", "Mathematics", "Physics"],
    sdgs: ["SDG 4"],
    sortOrder: 9,
  },
];

export const COMPETITIVE_METRICS_SEED: CompetitiveMetric[] = [
  {
    id: "leetcode",
    platform: "LeetCode Competitive Coding",
    headlineValue: "222",
    headlineLabel: "Problems Solved",
    percentileOrBadge: "Beats 94.2%",
    profileUrl: "https://github.com/rcbezhil18",
    breakdown: [
      { label: "Easy", value: "70" },
      { label: "Medium", value: "112" },
      { label: "Hard", value: "40" },
      { label: "Acceptance", value: "80.7%" },
    ],
    sortOrder: 1,
  },
  {
    id: "gradious",
    platform: "Gradious DSA & Placement Portal",
    headlineValue: "100%",
    headlineLabel: "DSA & Aptitude Mastery",
    percentileOrBadge: "Placement Prep Complete",
    breakdown: [
      { label: "DSA Chapters", value: "34 / 34" },
      { label: "Aptitude", value: "129 / 129" },
      { label: "Solved", value: "160" },
      { label: "1st-Attempt", value: "153" },
    ],
    sortOrder: 2,
  },
];
