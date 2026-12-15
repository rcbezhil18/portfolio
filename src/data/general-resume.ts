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
    "Third-year Computer Science undergraduate (CGPA 7.57) with software engineering internship experience and live production client deployments, seeking Software Engineering roles to build scalable, reliable systems and apply strong computer science and problem-solving fundamentals.",
  education: [
    {
      institution: "Ramco Institute of Technology (Autonomous), Rajapalayam, Tamil Nadu",
      duration: "Aug 2024 – May 2028",
      details:
        "Bachelor of Engineering in Computer Science and Engineering  |  3rd Year  |  CGPA: 7.57  |  Register Number: 953624104043",
    },
    {
      institution: "Higher Secondary Certificate (12th Grade), Tamil Nadu State Board  |  84.5%",
      duration: "May 2023",
      details: "",
    },
  ],
  workExperience: [
    {
      role: "Freelance Full-Stack Web Developer (Live Client Systems)",
      location: "Remote, India",
      duration: "Sep 2026 – Dec 2026",
      highlights: [
        "Delivered five live client platforms (alamaari.in, annapoornamithai.in, crackersfalls.in, rbksivakasi.in, amirthamdoc.in) using Next.js 16, React 19, TypeScript, TanStack Start, Three.js, Shopify API, and Firebase.",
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
      techStack: "React 18, Firebase, Gemini Flash, Recharts",
      liveLabel: "faces-001.web.app",
      liveUrl: "https://faces-001.web.app",
      caseStudyRoute: "/projects/faces-analytics",
      timeline: "Oct 2026",
      highlights: [
        "Launched a four-role NAAC and NBA evaluation system serving 190 students, 37 faculty, and 59 courses using decoupled Cloud Firestore batch writes and zero-read security rules for student anonymity.",
        "Integrated Gemini Flash executive accreditation summaries alongside interactive Recharts sentiment analytics.",
      ],
    },
    {
      title: "Medflix — Pharmaceutical Operating System (1st Prize)",
      techStack: "React 19, Firebase, Gemini OCR, Razorpay",
      liveLabel: "medflix1.web.app",
      liveUrl: "https://medflix1.web.app",
      caseStudyRoute: "/projects/medflix",
      timeline: "Sep 2026",
      highlights: [
        "Developed a three-role pharmacy fulfillment platform on Firebase Hosting and Cloud Firestore pairing Gemini Vision OCR prescription parsing with mandatory pharmacist verification gates for Schedule H medicines.",
        "Implemented atomic Cloud Firestore transactions for concurrency-safe stock locking, Razorpay payments, and live rider dispatch tracking.",
      ],
    },
    {
      title: "Signify — Offline Sign Language Recognition",
      techStack: "MediaPipe, ExtraTrees, Three.js, Firebase",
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
      label: "NPTEL (IIT Kharagpur / SWAYAM)",
      items: "Data Structure and Algorithms using Java (Elite, 78%)  ·  Programming In Java (Elite Silver, 83%)",
    },
    {
      label: "SWAYAM Plus & HackerRank",
      items:
        "AI and ML using Python (IITM Pravartak, 92% Proctored)  ·  SQL (Advanced)  ·  Problem Solving (Intermediate)",
    },
    {
      label: "Cloud, Security, Databases & Web",
      items:
        "Cloud Computing (Duke University)  ·  Debugging (Google / Coursera)  ·  Endpoint Security (Cisco)  ·  MongoDB Basics (MongoDB, Inc.)  ·  Applied Generative AI (Infosys Springboard)  ·  Front End Libraries (freeCodeCamp)",
    },
  ],
  achievementsAndLeadership: [
    {
      label: "Competitions & Coding",
      items:
        "1st Prize — Cipher Carnival CTF  ·  1st Prize — RIT Project Expo 2026 (Medflix)  ·  Hack the Horizon 2.0  ·  ACM Paper (Sentiment Analysis)  ·  LeetCode: 222 Solved (70 Easy, 112 Medium, 40 Hard; Beats 94.2%)  ·  Gradious Portal: 100% DSA & Aptitude",
    },
    {
      label: "Leadership & Memberships",
      items:
        "IEEE & IEEE Computer Society Student Member (#102259844)  ·  Student Coordinator — Code Sprint 2026 & Rapid Fire Debugging  ·  Technical Resource Support — National Level WebXR Workshop",
    },
  ],
  additionalInformation: [
    {
      label: "Languages Spoken",
      items: "Tamil, English, Telugu (Speak Only)",
    },
    {
      label: "Strengths",
      items: "Quick Learner, Strong Communication, Team Player, Adaptability, End-to-End Ownership",
    },
    {
      label: "Interests",
      items: "Software Development, Full-Stack Systems, Applied AI, Cybersecurity, Cloud Computing, Database Systems",
    },
  ],
};
