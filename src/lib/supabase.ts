import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Mock database store for run-in-browser demo mode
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
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
  method: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "project" | "certificate" | "achievement";
  imageUrl: string;
}

const mockProjects: Project[] = [
  {
    id: "exam-seat-allocation",
    title: "Exam Seating Allocation System",
    category: "Full Stack Development",
    tags: ["React", "Node.js", "MySQL", "Express", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An automated exam seating allocation system designed to distribute students based on registry data and exam room capacity constraints.",
    problem: "Manual examination seat allocation in colleges is repetitive, error-prone, and leads to uneven seating densities.",
    solution: "A smart algorithm-driven system that maps student count lists against hall configurations to produce optimized seating patterns, ensuring conflict-free seating layouts.",
    architecture: "Client-Server architecture. Next.js App Router/React frontend sends CSV datasets to a Node.js API which allocates students alternately and stores results in a relational database.",
    features: [
      "Dynamic data intake for students & exam halls",
      "Alternating seating distribution algorithm",
      "Real-time visual map of exam rooms",
      "Automated PDF export layouts for room gate and desk tags",
      "Search portal for students using registration ID numbers"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "jsPDF"],
    challenges: "Handling uneven numbers of students per department room capacity. Solved using balanced round-robin row allocation controllers.",
    learningOutcomes: [
      "Algorithm design for resource optimization",
      "Managing relational database schemas with high concurrency",
      "PDF formatting and layout generation in browser environments"
    ],
    githubUrl: "https://github.com/rcbezhil18/exam-seat-allocation",
    liveUrl: "https://exam-seating-demo.vercel.app",
    futureScope: "Integration with biometric check-in at exam halls and automated barcode verification for student ID cards.",
    databaseSchema: "Students (id, name, register_no, dept_id) | Halls (id, name, capacity, rows, cols) | Exams (id, code, name, date) | Allocations (id, student_id, hall_id, exam_id, seat_no)",
    flowDiagram: "Upload datasets -> Parse capacities -> Run seating distribution algorithm -> Commit to database -> Export seating layouts PDFs",
    timeline: "3 Months (Academic Project)"
  },
  {
    id: "certificate-generator",
    title: "Certificate Generator",
    category: "Developer Tool",
    tags: ["React", "Canvas API", "Supabase Storage", "Tailwind CSS", "Resend API"],
    image: "https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80"
    ],
    description: "High-performance bulk certificate generation and distribution platform that automates PDF creation based on dynamic user input datasets.",
    problem: "Manually designing, exporting, and mailing certificates for web conferences, bootcamps, and events is extremely tedious and prone to human typos.",
    solution: "A web platform that imports user records, draws participant names onto a visual certificate template, compiles PDFs, and automatically sends them via email templates.",
    architecture: "Client-side certificate generation using the HTML5 Canvas API for instantaneous previews, throttled server actions for email queues, and Supabase Storage buckets.",
    features: [
      "Template coordinates editor",
      "Bulk processing of up to 1,000+ certificates in one batch",
      "Dynamic email dispatch via Resend API",
      "Automated PDF export layouts"
    ],
    techStack: ["React", "HTML5 Canvas API", "Supabase Storage", "Tailwind CSS", "Resend", "Next.js Server Actions"],
    challenges: "Browser tab freezes when rendering hundreds of heavy canvas images. Solved using batched queuing processes.",
    learningOutcomes: [
      "Canvas coordinate calculations and custom font integrations",
      "Bulk asynchronous task scheduling",
      "Deploying secure email microservices"
    ],
    githubUrl: "https://github.com/rcbezhil18/certificate-generator",
    liveUrl: "https://cert-generator-demo.vercel.app",
    futureScope: "Integrating decentralized digital signatures to prevent certificate forgery.",
    databaseSchema: "Templates (id, name, image_url, coordinates_json) | Batches (id, name, created_at) | Recipients (id, name, email, cert_uid)",
    flowDiagram: "Load Template -> Draw Text coordinates -> Render Canvas -> Convert to PDF -> Send via Resend Mailer",
    timeline: "2 Months"
  },
  {
    id: "client-management-system",
    title: "Client Management & Inventory System (DBMS)",
    category: "Enterprise Software",
    tags: ["Next.js", "TypeScript", "SQL", "DBMS", "Clerk"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An inventory and client relations dashboard designed to execute CRUD operations with a highly structured database design using SQL.",
    problem: "Small retail and service operations struggle to manage inventory counts and link them to customer invoice databases.",
    solution: "A unified DBMS console that handles item logs, client purchase histories, invoices, and updates inventory stocks in real-time.",
    architecture: "Next.js front portal querying a SQL database. Authentication handles role-based panel logins, while database constraints ensure inventory consistency.",
    features: [
      "Real-time Inventory Tracking and low-stock alerts",
      "Client profile management with purchase directories",
      "Complete CRUD interfaces for editing stocks and invoices",
      "Secure SQL query controller with schema sanitization"
    ],
    techStack: ["Next.js", "TypeScript", "SQL", "MySQL / Supabase PostgreSQL", "Clerk Auth", "Tailwind CSS"],
    challenges: "Preventing race conditions where simultaneous client orders exceed actual warehouse counts. Resolved using transaction blocks.",
    learningOutcomes: [
      "Designing normal-form relational database schemas (1NF, 2NF, 3NF)",
      "Writing optimized index-backed SQL CRUD statements",
      "Role-based control logs for administrators"
    ],
    githubUrl: "https://github.com/rcbezhil18/client-crm",
    liveUrl: "https://client-crm-demo.vercel.app",
    futureScope: "Integrating automated vendor requisition orders triggered by low-stock thresholds.",
    databaseSchema: "Clients (id, name, email, phone) | Products (id, name, stock_count, price) | Invoices (id, client_id, total_amount) | Invoice_Items (id, invoice_id, product_id, quantity)",
    flowDiagram: "Client Profile -> Create Invoice -> Select Products -> Verify Stock Counts -> Deduct Inventory -> Finalize Invoice",
    timeline: "4 Months"
  },
  {
    id: "heart-disease-predictor",
    title: "Heart Disease Predictor (AI/ML)",
    category: "Machine Learning / HealthTech",
    tags: ["Python", "Flask", "React", "Scikit-Learn", "Machine Learning"],
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An AI-powered diagnostic screening portal that runs a trained ML model to predict heart disease risk metrics.",
    problem: "Cardiovascular conditions are difficult to screen without specialized, costly tools, missing early warnings.",
    solution: "A web application utilizing clinical patient factors (ECG records, cholesterol, age) to generate risk probability scores using a random forest classifier model.",
    architecture: "React frontend calling a Python Flask API. The microservice loads a pre-trained Scikit-Learn classifier serialized into a pickle format, executes the forward pass, and returns prediction statistics.",
    features: [
      "User-friendly clinical parameter form inputs",
      "Visual probability confidence charts",
      "Random Forest model trained on clinical healthcare datasets",
      "SHAP feature importance graph explanations"
    ],
    techStack: ["React", "Python", "Flask", "Scikit-Learn", "Pandas", "Tailwind CSS"],
    challenges: "Cleaning missing clinical feature logs without skewing classification results. Solved using median imputation.",
    learningOutcomes: [
      "Model training, cross-validation, and performance evaluation metrics",
      "Connecting Python API servers with React TypeScript clients",
      "Interpreting classifier features weights"
    ],
    githubUrl: "https://github.com/rcbezhil18/heart-predictor",
    liveUrl: "https://heart-disease-ai.vercel.app",
    futureScope: "Integrating smart-watch fitness APIs for active data ingestion.",
    databaseSchema: "Screenings (id, age, gender, cholesterol, electrocardiogram, result_probability, date_created)",
    flowDiagram: "Input parameters -> Validate formats -> REST Post request -> Flask Predict -> Return classification metrics -> Render charts",
    timeline: "2 Months"
  }
];

const mockBlogs: Blog[] = [
  {
    slug: "mastering-framer-motion-react-19",
    title: "Mastering Framer Motion in React 19: A Premium Guide",
    excerpt: "Learn how to build jaw-dropping micro-interactions, page transition routes, and magnetic cursor followers with the latest features of React 19 and Framer Motion.",
    content: `## The Art of Motion

Creating a premium website is not just about choosing colors or fonts; it is about how the interface *feels* when a user interacts with it. Micro-interactions can transform a simple click into a premium tactile experience.

### Why Framer Motion?

Framer Motion is the gold standard for animations in the React ecosystem. It provides simple declarative syntaxes for complex layout transitions, drag states, and keyframe sequences.

\`\`\`tsx
import { motion } from "framer-motion";

export const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="px-6 py-3 bg-violet-600 text-white rounded-full font-medium"
    >
      {children}
    </motion.button>
  );
};
\`\`\`

### Integrating React 19

With React 19, hydration and component lifecycle rendering have been refined. Make sure your Framer Motion wrappers are loaded dynamically if they read window-level properties (like screen dimensions or mouse positions) to avoid server mismatch alerts.

Stay tuned for our next article, where we connect WebGL shaders with React Three Fiber!`,
    category: "Design & UX",
    date: "July 05, 2026",
    readTime: "4 Min Read",
    tags: ["React 19", "Framer Motion", "Tailwind CSS", "UX Design"]
  },
  {
    slug: "building-scalable-saas-with-supabase",
    title: "Building Scalable SaaS Products with Supabase & Server Actions",
    excerpt: "Discover how to leverage Next.js Server Actions alongside Supabase to build lightning-fast, secure, and type-safe database queries without writing separate API routes.",
    content: `## The Serverless Database Era

For full-stack developers, speed to market is critical. Having to spin up a server, write express routers, configure database connections, and set up Webpack can slow down your momentum.

This is where Next.js Server Actions and Supabase shine together.

### The Architecture

Instead of writing custom API routers, Next.js allows you to declare server-side functions that can be called directly from your client components:

\`\`\`ts
// src/app/actions.ts
"use server";

import { supabase } from "@/lib/supabase";

export async function submitContactMessage(formData: { name: string; email: string; message: string }) {
  if (!formData.name || !formData.email) {
    return { success: false, error: "Missing required fields" };
  }

  const { data, error } = await supabase
    .from("enquiries")
    .insert([formData]);

  if (error) throw error;
  return { success: true };
}
\`\`\`

### Benefits of this Stack

1. **Fully Type-Safe:** Generate TypeScript interfaces directly from your Supabase DB schema.
2. **Reduced Boilerplate:** Skip routing, body parsing, and status code management.
3. **Optimistic Updates:** Pair with React 19's \`useOptimistic\` hook for instantaneous interfaces.

In the next post, we will look at securing server actions with rate-limiting middleware.`,
    category: "Full Stack Development",
    date: "June 28, 2026",
    readTime: "6 Min Read",
    tags: ["Next.js 15", "Supabase", "Server Actions", "TypeScript"]
  }
];

const mockCertifications: Certificate[] = [
  {
    id: "cert-python",
    title: "Python Fundamentals",
    issuer: "Cognitive Class / IBM",
    date: "May 2024",
    credentialId: "PY-FUND-83921",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cert-google-ai",
    title: "Generative AI (Google)",
    issuer: "Google Cloud",
    date: "Jan 2025",
    credentialId: "G-GENAI-29104",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cert-hr-sql",
    title: "SQL Certification (HackerRank)",
    issuer: "HackerRank",
    date: "Feb 2025",
    credentialId: "HR-SQL-48901",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cert-ml-basics",
    title: "Machine Learning Basics",
    issuer: "Kaggle",
    date: "Mar 2025",
    credentialId: "KAG-ML-48092",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cert-web-fundamentals",
    title: "Web Development Fundamentals",
    issuer: "Coursera",
    date: "Jun 2024",
    credentialId: "COUR-WEB-98210",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cert-nptel-java",
    title: "NPTEL - Java Certification (Silver + Elite)",
    issuer: "NPTEL / IIT Madras",
    date: "Apr 2025",
    credentialId: "NPTEL-JAVA-28901",
    downloadUrl: "#",
    previewUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=600&q=80"
  }
];

const mockGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Exam Seat Allocation Dashboard Preview",
    category: "project",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-2",
    title: "Certificate Generator Design Canvas",
    category: "project",
    imageUrl: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-3",
    title: "Clerk Authentication integration dashboard view",
    category: "project",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-4",
    title: "Hackathon Winning Certificate 2025",
    category: "achievement",
    imageUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-5",
    title: "Smart Heart disease prediction visualizer charts",
    category: "project",
    imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-6",
    title: "University Merit Award Certificate",
    category: "certificate",
    imageUrl: "https://images.unsplash.com/photo-1589330694653-ded6df53f7eb?auto=format&fit=crop&w=800&q=80"
  }
];

// Helper database functions that route between Supabase and local mock storage
export const getProjects = async (): Promise<Project[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("projects").select("*").order("id");
    if (!error && data) return data as Project[];
  }
  return mockProjects;
};

export const getProjectById = async (id: string): Promise<Project | null> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
    if (!error && data) return data as Project;
  }
  return mockProjects.find((p) => p.id === id) || null;
};

export const getBlogs = async (): Promise<Blog[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("blogs").select("*").order("date", { ascending: false });
    if (!error && data) return data as Blog[];
  }
  return mockBlogs;
};

export const getBlogBySlug = async (slug: string): Promise<Blog | null> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).single();
    if (!error && data) return data as Blog;
  }
  return mockBlogs.find((b) => b.slug === slug) || null;
};

export const getCertifications = async (): Promise<Certificate[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("certifications").select("*").order("date", { ascending: false });
    if (!error && data) return data as Certificate[];
  }
  return mockCertifications;
};

export const getGallery = async (): Promise<GalleryItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("gallery").select("*").order("id");
    if (!error && data) return data as GalleryItem[];
  }
  return mockGallery;
};

export const saveEnquiry = async (enquiry: Omit<Enquiry, "id" | "createdAt">): Promise<boolean> => {
  const newEnquiry: Enquiry = {
    ...enquiry,
    id: Math.random().toString(36).substring(2, 11),
    createdAt: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("enquiries").insert([newEnquiry]);
    if (!error) return true;
  }

  // Fallback to local storage lists
  if (typeof window !== "undefined") {
    const current = JSON.parse(localStorage.getItem("enquiries") || "[]");
    current.push(newEnquiry);
    localStorage.setItem("enquiries", JSON.stringify(current));
  }
  return true;
};

export const getEnquiries = async (): Promise<Enquiry[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("enquiries").select("*").order("createdAt", { ascending: false });
    if (!error && data) return data as Enquiry[];
  }

  if (typeof window !== "undefined") {
    return JSON.parse(localStorage.getItem("enquiries") || "[]");
  }
  return [];
};

// --- DYNAMIC CMS HELPER EXTENSIONS ---

export interface Skill {
  id: string;
  name: string;
  level: number;
  status: string;
  years: string;
  category: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  scoreLabel: string;
  coursework: string; // Comma-separated coursework
  achievements: string; // Comma-separated achievements
}

export interface BioData {
  objective: string;
  biography: string;
  gpaValue: string;
}

const mockSkills: Skill[] = [
  { id: "s-java", name: "Java", level: 90, status: "Expert", years: "3 Years", category: "Languages" },
  { id: "s-sql", name: "SQL", level: 85, status: "Proficient", years: "2 Years", category: "Languages" },
  { id: "s-html-css", name: "HTML/CSS", level: 90, status: "Expert", years: "3 Years", category: "Languages" },
  { id: "s-cpp", name: "Basic C/C++", level: 75, status: "Competent", years: "2 Years", category: "Languages" },
  { id: "s-python", name: "Basic Python", level: 70, status: "Familiar", years: "1.5 Years", category: "Languages" },

  { id: "s-cn", name: "Computer Networks", level: 85, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-np", name: "Network Protocols", level: 80, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-sec", name: "Cybersecurity Fundamentals", level: 80, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-dbms", name: "DBMS", level: 85, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-norm", name: "Normalization", level: 85, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-er", name: "ER Diagrams", level: 85, status: "Proficient", years: "2 Years", category: "Networking & Security" },
  { id: "s-queries", name: "SQL Queries", level: 85, status: "Proficient", years: "2 Years", category: "Networking & Security" },

  { id: "s-git", name: "Git", level: 85, status: "Proficient", years: "2 Years", category: "Tools & Platforms" },
  { id: "s-github", name: "GitHub", level: 85, status: "Proficient", years: "2 Years", category: "Tools & Platforms" },
  { id: "s-vscode", name: "VS Code", level: 90, status: "Expert", years: "3 Years", category: "Tools & Platforms" },
  { id: "s-colab", name: "Google Colab", level: 80, status: "Proficient", years: "2 Years", category: "Tools & Platforms" },

  { id: "s-web", name: "Web Development", level: 85, status: "Proficient", years: "2 Years", category: "Concepts" },
  { id: "s-design", name: "Database Design", level: 85, status: "Proficient", years: "2 Years", category: "Concepts" },
  { id: "s-dsa", name: "Data Structures & Algorithms", level: 80, status: "Proficient", years: "2 Years", category: "Concepts" },
  { id: "s-os", name: "Operating Systems", level: 80, status: "Proficient", years: "2 Years", category: "Concepts" }
];

const mockEducation: EducationItem[] = [
  {
    id: "edu-be",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "Ramco Institute of Technology Rajapalayam Viduthunagar (RIT RJPM)",
    location: "Tamil Nadu, India",
    duration: "Aug. 2024 - Present (2nd Year)",
    score: "75%",
    scoreLabel: "Current Aggregate",
    coursework: "Data Structures & Algorithms, Computer Networks, Database Design (SQL), Operating Systems, Software Development, Cybersecurity Fundamentals",
    achievements: "Engineered an automated Exam Seating Allocation System utilizing alternate backtracking spacing to prevent exam cheating.,Awarded Silver + Elite certification in Java Programming by NPTEL.,Completed certification courses in Python, Generative AI (Google), SQL (HackerRank), and Machine Learning (Kaggle)."
  },
  {
    id: "edu-hsc",
    degree: "Higher Secondary Certificate (XII Grade)",
    institution: "Tamil Nadu State Board",
    location: "Tamil Nadu, India",
    duration: "Completed May 2023",
    score: "84.5%",
    scoreLabel: "Board Percentage",
    coursework: "Computer Science (OOP concepts), Mathematics & Calculus, Physics & Mechanics, Chemistry",
    achievements: "Graduated with an aggregate of 84.5% in the State Board Examinations.,Maintained a focus on programming, algorithmic logic, and computing fundamentals."
  }
];

const mockBio: BioData = {
  objective: "Motivated Computer Science Engineering student with strong interest in networking, cybersecurity, software development, database systems, and emerging technologies. Eager to apply academic knowledge and project experience in real-world applications. Committed to continuous learning, teamwork, and building efficient, scalable solutions.",
  biography: "I am a highly driven Computer Science Engineering student based in Tamil Nadu, India, specializing in software development, cybersecurity, and relational database systems. I approach every challenge with strict attention to performance, logical safety, and detailed formatting. I strive to design applications that resolve actual manual overheads, drawing inspiration from high-end modern engineering layouts.",
  gpaValue: "7.5"
};

// 1. Projects updates
export const saveProject = async (project: Project): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("projects").upsert([project]);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getProjects();
    const idx = current.findIndex((p) => p.id === project.id);
    if (idx > -1) {
      current[idx] = project;
    } else {
      current.push(project);
    }
    localStorage.setItem("projects", JSON.stringify(current));
  }
  return true;
};

export const deleteProject = async (id: string): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getProjects();
    const filtered = current.filter((p) => p.id !== id);
    localStorage.setItem("projects", JSON.stringify(filtered));
  }
  return true;
};

// 2. Skills queries
export const getSkills = async (): Promise<Skill[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("skills").select("*").order("name");
    if (!error && data) return data as Skill[];
  }
  if (typeof window !== "undefined") {
    const local = localStorage.getItem("skills");
    if (local) return JSON.parse(local);
    localStorage.setItem("skills", JSON.stringify(mockSkills));
  }
  return mockSkills;
};

export const saveSkill = async (skill: Skill): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("skills").upsert([skill]);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getSkills();
    const idx = current.findIndex((s) => s.id === skill.id);
    if (idx > -1) {
      current[idx] = skill;
    } else {
      current.push(skill);
    }
    localStorage.setItem("skills", JSON.stringify(current));
  }
  return true;
};

export const deleteSkill = async (id: string): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getSkills();
    const filtered = current.filter((s) => s.id !== id);
    localStorage.setItem("skills", JSON.stringify(filtered));
  }
  return true;
};

// 3. Education queries
export const getEducation = async (): Promise<EducationItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("education").select("*").order("id");
    if (!error && data) return data as EducationItem[];
  }
  if (typeof window !== "undefined") {
    const local = localStorage.getItem("education");
    if (local) return JSON.parse(local);
    localStorage.setItem("education", JSON.stringify(mockEducation));
  }
  return mockEducation;
};

export const saveEducation = async (edu: EducationItem): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("education").upsert([edu]);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getEducation();
    const idx = current.findIndex((e) => e.id === edu.id);
    if (idx > -1) {
      current[idx] = edu;
    } else {
      current.push(edu);
    }
    localStorage.setItem("education", JSON.stringify(current));
  }
  return true;
};

export const deleteEducation = async (id: string): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    const current = await getEducation();
    const filtered = current.filter((e) => e.id !== id);
    localStorage.setItem("education", JSON.stringify(filtered));
  }
  return true;
};

// 4. Biography queries
export const getBio = async (): Promise<BioData> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("bio").select("*").single();
    if (!error && data) return data as BioData;
  }
  if (typeof window !== "undefined") {
    const local = localStorage.getItem("bio");
    if (local) return JSON.parse(local);
    localStorage.setItem("bio", JSON.stringify(mockBio));
  }
  return mockBio;
};

export const saveBio = async (bio: BioData): Promise<boolean> => {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("bio").upsert([bio]);
    if (!error) return true;
  }
  if (typeof window !== "undefined") {
    localStorage.setItem("bio", JSON.stringify(bio));
  }
  return true;
};
