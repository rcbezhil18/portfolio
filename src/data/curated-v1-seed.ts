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

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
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

/**
 * The site's words about each project. Every fact here is on the resume, on a certificate,
 * or can be seen on the live site. Keep it that way when adding to it.
 */
export const CURATED_PROJECTS: Project[] = [
  {
    id: "alamaari-interiors",
    title: "Alamaari Interiors : Interior design website",
    category: "Real-Time Projects",
    tags: ["Next.js 16", "React 19", "TypeScript", "Firebase", "Tailwind CSS"],
    image: "/projects/alamaari-interiors.png",
    gallery: ["/projects/alamaari-interiors.png"],
    description:
      "Website for a modular kitchen and home interiors company in Udumalpet, Tamil Nadu. Visitors can browse finished homes, see an estimated cost and book a consultation.",
    problem:
      "Room photographs are heavy, and they can make an interior design site slow on a phone. The company also needed one place for enquiries, portfolio photos and job openings.",
    solution:
      "A fast Next.js website with an instant cost estimate and a booking form, and a private admin area where the team updates the site on its own.",
    architecture:
      "The pages are built ahead of time with Next.js, so they open quickly. Enquiries and portfolio entries are stored in Cloud Firestore, and security rules keep the admin area private.",
    features: [
      "An estimated cost that changes with the type of work and the size of the home",
      "Admin area for portfolio photos and job openings",
      "PageSpeed score of 93 on mobile and 95+ on desktop",
      "Enquiry form that saves to Cloud Firestore",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Cloud Firestore", "Firebase Auth"],
    challenges:
      "Keeping the photographs sharp while the first screen still opens quickly on a slow mobile connection. Converting them to WebP, and sending each phone only the size it needs, made the difference.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://alamaari.com",
    futureScope: "",
    flowDiagram: "Browse the portfolio -> See an estimated cost -> Send an enquiry -> The team replies",
    timeline: "Oct to Nov 2026",
    sortOrder: 1,
  },
  {
    id: "medflix",
    title: "Medflix : Online pharmacy with prescription checks",
    category: "AI and Machine Learning",
    tags: ["React 19", "Gemini Vision OCR", "Firebase", "Razorpay"],
    image: "/projects/medflix.png",
    gallery: ["/projects/medflix.png", "/evidence/rit-project-expo-first-place.webp"],
    description:
      "An online pharmacy project that reads a photo of a prescription, then waits for a pharmacist to approve it before the order can go ahead. First prize at the RIT Project Expo 2026.",
    problem:
      "Medicines can be sold online without a proper prescription check. And when two people order the last strip at the same moment, both can end up paying for it.",
    solution:
      "Gemini reads the prescription photo and lists the medicines. A pharmacist then checks the list, and only an approved order can move on to payment and delivery.",
    architecture:
      "A React app on Firebase with three kinds of account. Cloud Firestore holds the stock, the prescriptions and the orders, and Gemini turns each photo into a list the pharmacist can check.",
    features: [
      "Reads medicine names from a photo of the prescription",
      "A pharmacist must approve every Schedule H medicine",
      "Stock is reserved safely, so the same item is never sold twice",
      "Razorpay checkout and live tracking of the delivery",
    ],
    techStack: ["React 19", "Firebase", "Cloud Firestore", "Gemini Vision OCR", "Razorpay"],
    challenges:
      "Stopping two orders from taking the same stock. Each order checks and reduces the count in a single Firestore transaction, so the second one is refused instead of overselling.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://medflix1.web.app",
    futureScope: "",
    flowDiagram: "Upload the prescription -> Gemini reads it -> Pharmacist approves -> Stock is reserved -> Payment",
    timeline: "Sep 2026",
    sortOrder: 2,
  },
  {
    id: "signify",
    title: "Signify : Offline sign language recognition",
    category: "AI and Machine Learning",
    tags: ["MediaPipe WASM", "Scikit-Learn", "Three.js", "React"],
    image: "/projects/signify.png",
    gallery: ["/projects/signify.png", "/evidence/hack-the-horizon-2.webp"],
    description:
      "A sign language interpreter that runs inside the browser. It recognises 61 Indian and 29 American signs from a webcam, says them aloud, and keeps working offline.",
    problem:
      "When sign recognition runs on a server, every camera frame has to travel there and back. That adds delay, and it fails when the internet does.",
    solution:
      "Signify does all the work on the visitor's own device, so no video is uploaded. It finds the hands, names the sign, then shows it as text and speaks it.",
    architecture:
      "MediaPipe takes 202 measurements from each camera frame. Seven frames are smoothed together, then an ExtraTrees model picks the sign. Three.js draws the 3D avatar.",
    features: [
      "97.07% accuracy on Indian signs and 99.24% on American signs",
      "28.5 frames per second, with a delay of 13.2 ms",
      "Tested on 546 videos that were kept out of the training",
      "3D avatar, spoken output and emergency SOS detection",
    ],
    techStack: ["React", "TypeScript", "MediaPipe WASM", "Scikit-Learn", "Three.js", "Firebase Hosting"],
    challenges: "Making the trained model small enough to load quickly, without freezing the page while the camera is running.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://xforce-sign.web.app",
    futureScope: "",
    flowDiagram: "Webcam -> Hand positions -> Seven frames smoothed -> Sign is recognised -> Text, voice and avatar",
    timeline: "Sep 2026",
    sortOrder: 3,
  },
  {
    id: "annapoorna-mithai",
    title: "Annapoorna Mithai : Online sweet shop",
    category: "Real-Time Projects",
    tags: ["React 19", "TanStack Start", "Shopify", "Firebase", "WhatsApp"],
    image: "/projects/annapoorna-mithai.png",
    gallery: ["/projects/annapoorna-mithai.png"],
    description:
      "Online shop for a traditional sweet maker. Products and prices come straight from Shopify, and customers can check out there or send the order on WhatsApp.",
    problem:
      "Delivery apps take a fee from every order and keep the customer for themselves. A small sweet shop needed a place of its own to sell.",
    solution:
      "A shop that reads its products from Shopify, keeps order details in Firebase, and can hand the whole cart over to WhatsApp, already written out.",
    architecture:
      "Built with TanStack Start and React 19. Shopify supplies the products and the checkout, and Firebase looks after sign-in and order records.",
    features: [
      "Live products, sizes and prices from Shopify",
      "Festival specials at the front of the shop",
      "Order records kept in Cloud Firestore",
      "One tap to send the cart on WhatsApp",
    ],
    techStack: ["React 19", "TanStack Start", "TypeScript", "Shopify API", "Firebase", "Tailwind CSS"],
    challenges: "Keeping the cart the same in two places: the Shopify checkout and the WhatsApp order message.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://annapoornamithai.in",
    futureScope: "",
    flowDiagram: "Browse the sweets -> Choose a size -> Fill the cart -> Pay on Shopify or order on WhatsApp",
    timeline: "Oct to Dec 2026",
    sortOrder: 4,
  },
  {
    id: "faces-analytics",
    title: "FACES : Course feedback for colleges",
    category: "College Software",
    tags: ["React 18", "Cloud Firestore", "Gemini Flash", "Recharts"],
    image: "/projects/faces-analytics.png",
    gallery: ["/projects/faces-analytics.png"],
    description:
      "A course feedback system for 190 students, 37 faculty and 59 courses. Students answer anonymously, and the college gets charts and written summaries for NAAC and NBA.",
    problem:
      "Collecting feedback in spreadsheets is slow, and nobody has time to read every comment. Students also need to trust that their answers stay anonymous.",
    solution:
      "Each student rates a course once. The totals update straight away, and Gemini turns the written comments into a short summary for the report.",
    architecture:
      "A React app on Firebase with four kinds of account. Dashboards read ready-made totals instead of every single answer, which keeps them quick and cheap to run.",
    features: [
      "Four roles, each with its own view",
      "Anonymous answers, stored apart from student names",
      "Summaries of the written comments by Gemini Flash",
      "Charts and reports for NAAC and NBA accreditation",
    ],
    techStack: ["React 18", "Firebase Auth", "Firebase Hosting", "Cloud Firestore", "Gemini Flash", "Recharts"],
    challenges:
      "Making sure each student answers only once, without recording who said what. The mark that says \"done\" and the answer itself are stored separately.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://faces-001.web.app",
    futureScope: "",
    flowDiagram: "Student answers -> Marked as done -> Totals update -> Gemini writes a summary",
    timeline: "Oct 2026",
    sortOrder: 5,
  },
  {
    id: "examseat-internship",
    title: "ExamSeat : Exam hall seating for colleges",
    category: "College Software",
    tags: ["React", "Node.js", "PostgreSQL", "Express", "JWT"],
    image: "/projects/examseat-internship.png",
    gallery: ["/projects/examseat-internship.png", "/evidence/aj-solutions-internship.webp"],
    description:
      "Exam seating software, built during an internship at AJ Solutions in Sivakasi. It arranges the seats, checks exam fees and prints what each hall needs.",
    problem: "College exam offices can spend days arranging seats in Excel by hand, then formatting hall charts and tickets.",
    solution:
      "Upload the student list, and ExamSeat seats the departments alternately, so neighbours write different papers. It then prints the documents for every hall.",
    architecture:
      "React and Vite in front, Node.js and Express behind, and PostgreSQL for students, halls and seats. JWT protects the sign-in, and PDFKit draws the printed pages.",
    features: [
      "Alternate seating, so neighbours write different papers",
      "Student lists imported from Excel",
      "Seating grids, invigilator charts and hall tickets as PDF",
      "Fee payments checked by QR code or UTR number",
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT", "PDFKit"],
    challenges:
      "Departments are never the same size. The hard part was seating the students left over without putting the same paper side by side.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://exam-seating-allocation-system.vercel.app",
    futureScope: "",
    flowDiagram: "Upload the student list -> Seats are arranged -> Saved in PostgreSQL -> Print the PDFs",
    timeline: "Jun 2026",
    sortOrder: 6,
  },
  {
    id: "crackers-falls",
    title: "Crackers Falls : Fireworks shop in Sivakasi",
    category: "Real-Time Projects",
    tags: ["React", "Three.js", "jsPDF", "WhatsApp", "Tailwind CSS"],
    image: "/projects/crackers-falls.png",
    gallery: ["/projects/crackers-falls.png"],
    description:
      "Online catalogue and billing for a fireworks seller in Sivakasi. Customers pick from more than 100 products, see the total straight away and send the order on WhatsApp.",
    problem:
      "Fireworks sellers depend on blurred PDF price lists, and every WhatsApp order has to be added up by hand in the busiest weeks of the year.",
    solution:
      "A catalogue that customers can search, with a total that adds itself up, a PDF bill, and an order that opens in WhatsApp already written out.",
    architecture:
      "A React app. The catalogue, the totals and the PDF files are all made in the visitor's own browser, so there is little to wait for.",
    features: [
      "Catalogue with search, categories and live totals",
      "PDF bills made in the browser",
      "Orders sent to WhatsApp, already written out",
      "A 3D scene built with Three.js",
    ],
    techStack: ["React", "TypeScript", "Three.js", "jsPDF", "WhatsApp", "Tailwind CSS"],
    challenges: "Making a PDF with many pages on a low-cost phone, without freezing the screen.",
    learningOutcomes: [],
    githubUrl: "https://github.com/rcbezhil18",
    liveUrl: "https://crackersfalls.in",
    futureScope: "",
    flowDiagram: "Search the catalogue -> Fill the cart -> Get a PDF bill -> Send it on WhatsApp",
    timeline: "2026",
    sortOrder: 7,
  },
];

/** Titles, dates, scores and IDs are copied from the certificates themselves. */
export const CURATED_CERTIFICATES: Certificate[] = [
  {
    id: "cert-03-swayam-aiml",
    title: "AI and ML using Python",
    issuer: "IITM Pravartak, SWAYAM Plus",
    date: "July 2026",
    credentialId: "DSA01129_458",
    downloadUrl: "/certificates/swayam-aiml-python.webp",
    previewUrl: "/certificates/swayam-aiml-python.webp",
    verifyUrl: "https://digitalskills.iitmpravartak.org.in/iitprogram/pages/certificate/DSA01129_458.pdf",
    scoreOrLevel: "92%, proctored exam",
    sortOrder: 1,
  },
  {
    id: "cert-02-nptel-java",
    title: "Programming in Java",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Jul to Oct 2025",
    credentialId: "NPTEL25CS110S469000736",
    downloadUrl: "/certificates/nptel-java-silver.webp",
    previewUrl: "/certificates/nptel-java-silver.webp",
    scoreOrLevel: "Elite Silver, 83%",
    sortOrder: 2,
  },
  {
    id: "cert-01-nptel-dsa-java",
    title: "Data Structures and Algorithms using Java",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Jul to Oct 2026",
    credentialId: "NPTEL26CS162S867601184",
    downloadUrl: "/certificates/nptel-dsa-java.pdf",
    previewUrl: "/certificates/nptel-dsa-java.webp",
    verifyUrl: "https://nptel.ac.in/verify/NOC-8SQ2-4AFP-X9H6S",
    scoreOrLevel: "Elite, 78%",
    sortOrder: 3,
  },
  {
    id: "cert-11-hackerrank-sql",
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "March 2026",
    credentialId: "CC98D1CBECDF",
    downloadUrl: "/certificates/hackerrank-sql.webp",
    previewUrl: "/certificates/hackerrank-sql.webp",
    verifyUrl: "https://www.hackerrank.com/certificates/cc98d1cbecdf",
    scoreOrLevel: "Skill test passed",
    sortOrder: 4,
  },
  {
    id: "cert-12-hackerrank-problem-solving",
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    date: "September 2025",
    credentialId: "3493C2DD296F",
    downloadUrl: "/certificates/hackerrank-ps-intermediate.webp",
    previewUrl: "/certificates/hackerrank-ps-intermediate.webp",
    verifyUrl: "https://www.hackerrank.com/certificates/3493c2dd296f",
    scoreOrLevel: "Skill test passed",
    sortOrder: 5,
  },
  {
    id: "cert-04-coursera-cloud",
    title: "Cloud Computing Foundations",
    issuer: "Duke University, Coursera",
    date: "October 2026",
    credentialId: "MOBEBA7K9AYY",
    downloadUrl: "/certificates/coursera-duke-cloud.pdf",
    previewUrl: "/certificates/coursera-duke-cloud.webp",
    verifyUrl: "https://coursera.org/verify/MOBEBA7K9AYY",
    sortOrder: 6,
  },
  {
    id: "cert-13-cisco-endpoint",
    title: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    date: "August 2026",
    credentialId: "2e9e6527-b718-455e-9140-a29ada74fa05",
    downloadUrl: "/certificates/cisco-endpoint-security.pdf",
    previewUrl: "/certificates/cisco-endpoint-security.webp",
    verifyUrl: "https://www.netacad.com/recognitions/verify/2e9e6527-b718-455e-9140-a29ada74fa05",
    sortOrder: 7,
  },
  {
    id: "cert-14-mongodb-basics",
    title: "MongoDB Basics for Students",
    issuer: "MongoDB",
    date: "July 2026",
    credentialId: "f615111b-767a-4e65-ba5b-08e8391cf420",
    downloadUrl: "/certificates/mongodb-basics.pdf",
    previewUrl: "/certificates/mongodb-basics.webp",
    verifyUrl: "https://www.credly.com/badges/f615111b-767a-4e65-ba5b-08e8391cf420",
    sortOrder: 8,
  },
  {
    id: "cert-15-infosys-genai",
    title: "Applied Generative AI",
    issuer: "Infosys Springboard",
    date: "March 2026",
    downloadUrl: "/certificates/infosys-applied-genai.pdf",
    previewUrl: "/certificates/infosys-applied-genai.webp",
    sortOrder: 9,
  },
  {
    id: "cert-16-google-debugging",
    title: "Troubleshooting and Debugging Techniques",
    issuer: "Google, Coursera",
    date: "August 2025",
    downloadUrl: "/certificates/coursera-google-debugging.webp",
    previewUrl: "/certificates/coursera-google-debugging.webp",
    sortOrder: 10,
  },
  {
    id: "cert-10-celonis-rising-star",
    title: "Process Intelligence Rising Star, Automation",
    issuer: "Celonis Academy",
    date: "December 2026",
    credentialId: "8ae844ef-6232-4ff3-8216-12f6f0220727",
    downloadUrl: "/certificates/celonis-rising-star.pdf",
    previewUrl: "/certificates/celonis-rising-star.webp",
    verifyUrl: "https://www.credly.com/badges/8ae844ef-6232-4ff3-8216-12f6f0220727",
    sortOrder: 11,
  },
  {
    id: "cert-17-freecodecamp-web",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "December 2024",
    downloadUrl: "/certificates/freecodecamp-frontend.webp",
    previewUrl: "/certificates/freecodecamp-frontend.webp",
    verifyUrl: "https://www.freecodecamp.org/certification/fcc3e7f8836-545f-4d26-823e-9ea7eb535f88/responsive-web-design",
    sortOrder: 12,
  },
  {
    id: "cert-06-aws-genai",
    title: "AWS Generative AI Developer, exam preparation course",
    issuer: "LinkedIn Learning",
    date: "June 2026",
    downloadUrl: "/certificates/linkedin-aws-genai.webp",
    previewUrl: "/certificates/linkedin-aws-genai.webp",
    scoreOrLevel: "30 hour course",
    sortOrder: 13,
  },
  {
    id: "cert-aj-internship",
    title: "Full Stack Development Internship",
    issuer: "AJ Solutions",
    date: "June 2026",
    downloadUrl: "/evidence/aj-solutions-internship.webp",
    previewUrl: "/evidence/aj-solutions-internship.webp",
    scoreOrLevel: "Three weeks",
    sortOrder: 14,
  },
];

/** A note in brackets is shown beside the name. Projects and certificates are linked by `skill-proof.ts`. */
export const CURATED_SKILLS: Skill[] = [
  { id: "sk-java", name: "Java (NPTEL: Programming 83%, Data Structures 78%)", category: "Languages", sortOrder: 1 },
  { id: "sk-ts", name: "JavaScript & TypeScript", category: "Languages", sortOrder: 2 },
  { id: "sk-python", name: "Python (AI and ML using Python, 92%)", category: "Languages", sortOrder: 3 },
  { id: "sk-sql", name: "SQL (HackerRank, Advanced)", category: "Languages", sortOrder: 4 },
  { id: "sk-c", name: "C", category: "Languages", sortOrder: 5 },

  { id: "sk-next", name: "React 19 & Next.js 16", category: "Frontend", sortOrder: 6 },
  { id: "sk-tailwind", name: "Tailwind CSS", category: "Frontend", sortOrder: 7 },
  { id: "sk-three", name: "Three.js", category: "Frontend", sortOrder: 8 },
  { id: "sk-tanstack", name: "Vite & TanStack Start", category: "Frontend", sortOrder: 9 },

  { id: "sk-firebase", name: "Firebase (Firestore, Auth and Hosting)", category: "Backend & Databases", sortOrder: 10 },
  { id: "sk-node", name: "Node.js, Express & REST APIs", category: "Backend & Databases", sortOrder: 11 },
  { id: "sk-postgres", name: "PostgreSQL & MySQL", category: "Backend & Databases", sortOrder: 12 },
  { id: "sk-mongo", name: "MongoDB (MongoDB Basics for Students)", category: "Backend & Databases", sortOrder: 13 },
  { id: "sk-shopify", name: "Shopify API", category: "Backend & Databases", sortOrder: 14 },

  { id: "sk-gemini", name: "Gemini API", category: "AI, Testing & Tools", sortOrder: 15 },
  { id: "sk-mediapipe", name: "MediaPipe & Scikit-Learn", category: "AI, Testing & Tools", sortOrder: 16 },
  { id: "sk-security", name: "Endpoint security (Cisco Networking Academy)", category: "AI, Testing & Tools", sortOrder: 17 },
  { id: "sk-testing", name: "Selenium WebDriver & TestNG", category: "AI, Testing & Tools", sortOrder: 18 },
  { id: "sk-git", name: "Git, GitHub, Docker & Linux", category: "AI, Testing & Tools", sortOrder: 19 },
];

export const CURATED_EDUCATION: EducationItem[] = [
  {
    id: "edu-rit",
    degree: "B.E. Computer Science and Engineering",
    institution: "Ramco Institute of Technology (Autonomous)",
    location: "Rajapalayam, Tamil Nadu",
    duration: "2024 - 2028",
    score: "Third year",
    scoreLabel: "Now",
    coursework: "Data Structures, Algorithms, OOP, DBMS, Operating Systems, Computer Networks",
    achievements:
      "IEEE and IEEE Computer Society student member, Student coordinator for Code Sprint 2026 and Rapid Fire Debugging, Technical support at the national WebXR workshop",
    sortOrder: 1,
  },
  {
    id: "edu-hse",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Tamil Nadu State Board",
    location: "Sivakasi, Tamil Nadu",
    duration: "2022 - 2024",
    score: "Completed",
    scoreLabel: "12th standard",
    coursework: "Computer Science, Physics, Chemistry, Mathematics",
    achievements: "",
    sortOrder: 2,
  },
];

export const CURATED_BIO: BioData = {
  id: "main",
  name: "Ezhilarasan M",
  objective:
    "Aspiring Software Engineer in full-stack development and applied AI, aiming to build reliable, user-centric software systems while growing into a versatile systems architect who drives scalable, impactful engineering solutions.",
  biography:
    "I'm Ezhilarasan, and you can call me Ezhil. I'm a developer from Sivakasi, Tamil Nadu, in my third year of Computer Science at Ramco Institute of Technology.\n\nIn 2026 I built and launched five real-time projects: websites for an interiors company, a sweet shop, two fireworks sellers and a document writing office. Before that I was an intern at AJ Solutions, where I built ExamSeat, software that arranges exam hall seating. Medflix, my online pharmacy project, won first prize at the RIT Project Expo.\n\nI work on both sides of a product: the screens people use, and the server and database behind them. I want to build software people can rely on, and to learn how larger systems are put together.",
  gpaValue: "On the resume",
};

export const CURATED_GALLERY: GalleryItem[] = [
  { id: "gal-portrait", title: "Ezhilarasan M, portrait", category: "achievement", imageUrl: "/images/ezhilarasan-portrait.jpg", sortOrder: 1 },
  { id: "gal-expo-cert", title: "First place certificate, RIT Project Expo 2026 (Medflix)", category: "achievement", imageUrl: "/evidence/rit-project-expo-first-place.webp", sortOrder: 2 },
  { id: "gal-expo-1st", title: "Receiving first place, Cipher Carnival CTF, July 2026", category: "achievement", imageUrl: "/evidence/project-expo-1st-prize.webp", sortOrder: 2 },
  { id: "gal-aj-intern", title: "Internship certificate, AJ Solutions", category: "certificate", imageUrl: "/evidence/aj-solutions-internship.webp", sortOrder: 3 },
  { id: "gal-swayam", title: "AI and ML using Python, 92%, IITM Pravartak", category: "certificate", imageUrl: "/certificates/swayam-aiml-python.webp", sortOrder: 4 },
  { id: "gal-nptel-java", title: "Programming in Java, 83%, NPTEL", category: "certificate", imageUrl: "/certificates/nptel-java-silver.webp", sortOrder: 5 },
  { id: "gal-nptel-dsa", title: "Data Structures and Algorithms using Java, 78%, NPTEL", category: "certificate", imageUrl: "/certificates/nptel-dsa-java.webp", sortOrder: 6 },
  { id: "gal-duke-cloud", title: "Cloud Computing Foundations, Duke University", category: "certificate", imageUrl: "/certificates/coursera-duke-cloud.webp", sortOrder: 7 },
  { id: "gal-celonis", title: "Process Intelligence Rising Star, Celonis", category: "certificate", imageUrl: "/certificates/celonis-rising-star.webp", sortOrder: 8 },
  { id: "gal-hack-horizon", title: "Hack the Horizon 2.0 certificate (Signify)", category: "achievement", imageUrl: "/evidence/hack-the-horizon-2.webp", sortOrder: 9 },
  { id: "gal-ctf", title: "First place certificate, Cipher Carnival CTF", category: "achievement", imageUrl: "/evidence/ctf-1st-prize-cert.webp", sortOrder: 10 },
  { id: "gal-alamaari", title: "Alamaari Interiors, home page", category: "project", imageUrl: "/projects/alamaari-interiors.png", sortOrder: 11 },
  { id: "gal-medflix", title: "Medflix, home page", category: "project", imageUrl: "/projects/medflix.png", sortOrder: 12 },
  { id: "gal-signify", title: "Signify, home page", category: "project", imageUrl: "/projects/signify.png", sortOrder: 13 },
];
