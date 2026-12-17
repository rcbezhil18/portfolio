export interface ResumeEducationEntry {
  institution: string;
  duration: string;
  details: string;
}

export interface ResumeExperienceEntry {
  role: string;
  location: string;
  duration: string;
  highlights: string[];
  links?: { label: string; href: string }[];
}

export interface ResumeProjectEntry {
  title: string;
  techStack: string;
  liveLabel: string;
  liveUrl: string;
  caseStudyRoute: string;
  timeline: string;
  highlights: string[];
}

export interface ResumeLabeledGroup {
  label: string;
  items: string;
}

export interface GeneralResumeData {
  fullName: string;
  roleHeadline: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  location: string;
  links: { label: string; display: string; href: string }[];
  careerObjective: string;
  education: ResumeEducationEntry[];
  workExperience: ResumeExperienceEntry[];
  projects: ResumeProjectEntry[];
  skills: ResumeLabeledGroup[];
  certifications: ResumeLabeledGroup[];
  achievementsAndLeadership: ResumeLabeledGroup[];
  additionalInformation: ResumeLabeledGroup[];
}

export const GENERAL_RESUME_PDF_HREF = "/Ezhilarasan_M_Resume_General.pdf";

export const GENERAL_RESUME: GeneralResumeData = {
  fullName: "EZHILARASAN M",
  roleHeadline: "Computer Science Engineering Undergraduate · Full-Stack & Applied AI Developer",
  phoneDisplay: "+91 87542 63278",
  phoneHref: "tel:+918754263278",
  email: "rcbezhil18@gmail.com",
  location: "Sivakasi, Tamil Nadu, India",
  links: [
    {
      label: "LinkedIn",
      display: "linkedin.com/in/ezhilarasan--m",
      href: "https://www.linkedin.com/in/ezhilarasan--m",
    },
    {
      label: "GitHub",
      display: "github.com/rcbezhil18",
      href: "https://github.com/rcbezhil18",
    },
    {
      label: "Portfolio",
      display: "ezhil.tech",
      href: "https://ezhil.tech",
    },
  ],
  careerObjective:
    "Aspiring Software Engineer in full-stack development and applied AI, aiming to build reliable, user-centric software systems while growing into a versatile systems architect who drives scalable, impactful engineering solutions.",
  education: [
    {
      institution: "Bachelor of Engineering in Computer Science and Engineering",
      duration: "2024 – 2028",
      details: "Ramco Institute of Technology (Autonomous), Rajapalayam, Tamil Nadu  |  3rd Year  |  CGPA: 7.57",
    },
    {
      institution: "Higher Secondary Certificate (HSC)  |  84.5%",
      duration: "2024",
      details: "",
    },
  ],
  workExperience: [
    {
      role: "Freelance Full-Stack Web Developer (Live Client Systems)",
      location: "Remote, India",
      duration: "Sep 2026 – Dec 2026",
      highlights: [
        "Delivered five live client platforms (alamaari.com, annapoornamithai.in, crackersfalls.in, rbksivakasi.in, amirthamdoc.in) using Next.js 16, React 19, TypeScript, TanStack Start, Three.js, Shopify API, and Firebase.",
        "Architected Cloud Firestore, Firebase Auth, and Firebase Hosting backends with hardened security rules, CMS portals, bilingual 234+ item catalogs, jsPDF billing, WhatsApp CRM sync, and WebP optimizations reaching 93 Mobile and 95+ Desktop PageSpeed.",
      ],
    },
    {
      role: "Full Stack Development Intern — AJ Solutions",
      location: "Sivakasi, Tamil Nadu",
      duration: "Jun 2026",
      highlights: [
        "Engineered and deployed ExamSeat (exam-seating-allocation-system.vercel.app), a production exam seating and fee verification portal using React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, and JWT.",
        "Automated cohort-alternating seat allocation, Excel bulk student imports, 3 PDFKit report engines (seating grids, invigilator charts, hall tickets), and real-time QR/UTR verification.",
      ],
    },
  ],
  projects: [
    {
      title: "FACES — Course Evaluation & AI Analytics",
      techStack: "React 18, Firebase (Auth & Hosting), Cloud Firestore, Gemini Flash, Recharts",
      liveLabel: "faces-001.web.app",
      liveUrl: "https://faces-001.web.app",
      caseStudyRoute: "/projects/faces-analytics",
      timeline: "Oct 2026",
      highlights: [
        "Launched a four-role NAAC and NBA evaluation platform serving 190 students, 37 faculty, and 59 courses using decoupled Cloud Firestore batch writes and zero-read security rules for cryptographic student anonymity.",
        "Integrated Gemini Flash executive accreditation summaries alongside interactive Recharts sentiment analytics.",
      ],
    },
    {
      title: "Medflix — Pharmaceutical Operating System (1st Prize, Project Expo)",
      techStack: "React 19, Firebase, Cloud Firestore, Gemini Vision OCR, Razorpay",
      liveLabel: "medflix1.web.app",
      liveUrl: "https://medflix1.web.app",
      caseStudyRoute: "/projects/medflix",
      timeline: "Sep 2026",
      highlights: [
        "Developed a three-role pharmacy fulfillment platform pairing Gemini Vision OCR prescription parsing with mandatory human pharmacist verification gates for Schedule H medicines.",
        "Implemented atomic Cloud Firestore transactions for concurrency-safe stock locking, Razorpay checkout, and live rider dispatch tracking.",
      ],
    },
    {
      title: "Signify — Offline Sign Language Recognition",
      techStack: "MediaPipe WASM, ExtraTrees Classifier, Three.js, React, TypeScript, Firebase Hosting",
      liveLabel: "xforce-sign.web.app",
      liveUrl: "https://xforce-sign.web.app",
      caseStudyRoute: "/projects/signify",
      timeline: "Sep 2026",
      highlights: [
        "Created an offline browser vision pipeline extracting 202-dimensional landmarks with 7-frame smoothing, classifying 61 Indian Sign Language signs (97.07% accuracy, 97.01% Macro F1) and 29 ASL signs (99.24% accuracy) at 28.5 FPS (13.2 ms latency).",
        "Validated across 546 held-out videos from 3,630 samples with zero data leakage; added a Three.js 3D avatar, six-language speech synthesis (English, Tamil, Hindi, Telugu), and emergency SOS detection.",
      ],
    },
  ],
  skills: [
    {
      label: "Languages",
      items: "Java, C, SQL, HTML5, CSS3, JavaScript, Python",
    },
    {
      label: "Frontend & Web",
      items: "React 19, Next.js 16, TypeScript, Tailwind CSS, Vite, TanStack Start, Three.js, Recharts",
    },
    {
      label: "Backend, Cloud & Databases",
      items:
        "Firebase (Cloud Firestore, Auth, Hosting, App Hosting), Node.js, Express.js, PostgreSQL, MongoDB, MySQL, REST APIs, JWT",
    },
    {
      label: "AI, ML, QA & Security",
      items: "MediaPipe, Scikit-Learn, Gemini API, Pandas, NumPy, Flask, Selenium WebDriver, TestNG, Endpoint Security",
    },
    {
      label: "CS Fundamentals & Tools",
      items:
        "Data Structures, Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Git, GitHub, Docker, Linux, Vercel",
    },
  ],
  certifications: [
    {
      label: "NPTEL / SWAYAM",
      items:
        "Data Structures and Algorithms using Java (Elite, 78%)  |  Programming in Java (Elite Silver, 83%)  |  AI and ML using Python – IITM Pravartak (92% Proctored)",
    },
    {
      label: "HackerRank & Coding",
      items: "Problem Solving (Intermediate)  |  SQL (Advanced)",
    },
    {
      label: "Cloud, Security & Web",
      items:
        "Endpoint Security (Cisco)  |  Cloud Computing (Duke University)  |  Debugging (Google/Coursera)  |  MongoDB Basics (MongoDB, Inc.)  |  Applied Generative AI (Infosys Springboard)  |  Front End Libraries (freeCodeCamp)",
    },
  ],
  achievementsAndLeadership: [
    {
      label: "Competitions & Coding",
      items:
        "1st Prize – RIT Project Expo 2026 (Medflix)  |  1st Prize – Cipher Carnival CTF  |  Hack the Horizon 2.0  |  ACM Paper (Sentiment Analysis)  |  LeetCode: 222 Solved (70 Easy, 112 Medium, 40 Hard; Beats 94.2%)  |  Gradious Portal: 100% DSA & Aptitude",
    },
    {
      label: "Leadership & Memberships",
      items:
        "IEEE & IEEE Computer Society Student Member (#102259844)  |  Student Coordinator – Code Sprint 2026 & Rapid Fire Debugging  |  Technical Resource Support – National Level WebXR Workshop",
    },
  ],
  additionalInformation: [
    {
      label: "Languages Known",
      items: "Tamil, English, Telugu (Speak Only)",
    },
    {
      label: "Interests",
      items: "Software Development, Full-Stack Systems, Applied AI, Cybersecurity, Cloud Computing, Database Systems",
    },
  ],
};
