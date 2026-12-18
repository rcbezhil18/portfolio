import {
  CURATED_BIO,
  CURATED_CERTIFICATES,
  CURATED_EDUCATION,
  CURATED_PROJECTS,
  CURATED_SKILLS,
  type BioData,
  type Certificate,
  type EducationItem,
  type Project,
  type Skill,
} from "@/data/curated-v1-seed";
import { hasRepo } from "@/data/project-visuals";

/** The assistant speaks about what a tool does, not about the company behind it. */
const plain = (text: string) =>
  text
    .replace(/Gemini Vision OCR/g, "prescription scanning")
    .replace(/Gemini Flash/g, "AI summaries")
    .replace(/Gemini API/g, "AI features")
    .replace(/Gemini/g, "AI");

export interface PortfolioSnapshot {
  bio?: BioData;
  projects?: Project[];
  skills?: Skill[];
  certificates?: Certificate[];
  education?: EducationItem[];
}

export function buildPortfolioSystemContext(snapshot?: PortfolioSnapshot): string {
  const bio = snapshot?.bio || CURATED_BIO;
  const projects = snapshot?.projects?.length ? snapshot.projects : CURATED_PROJECTS;
  const skills = snapshot?.skills?.length ? snapshot.skills : CURATED_SKILLS;
  const certs = snapshot?.certificates?.length ? snapshot.certificates : CURATED_CERTIFICATES;
  const edus = snapshot?.education?.length ? snapshot.education : CURATED_EDUCATION;

  const groupedSkills = skills.reduce<Record<string, string[]>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s.name);
    return acc;
  }, {});

  const projectLines = projects
    .slice(0, 10)
    .map(
      (p) =>
        `- ${p.title} [id=${p.id}, route=/projects/${p.id}, category=${p.category}, timeline=${p.timeline}]: ${p.description} | Stack: ${p.techStack.join(", ")} | How it works: ${p.architecture}${p.liveUrl ? ` | Live: ${p.liveUrl}` : ""}`
    )
    .join("\n");

  const skillLines = Object.entries(groupedSkills)
    .map(([cat, list]) => `- ${cat}: ${list.join(", ")}`)
    .join("\n");

  const certLines = certs
    .slice(0, 20)
    .map((c) => `- ${c.title} | ${c.issuer} | ${c.date}${c.scoreOrLevel ? ` | ${c.scoreOrLevel}` : ""}${c.credentialId ? ` | ID: ${c.credentialId}` : ""}`)
    .join("\n");

  const eduLines = edus
    .map((e) => `- ${e.degree} at ${e.institution} (${e.duration})${e.achievements ? `; ${e.achievements}` : ""}`)
    .join("\n");

  return plain([
    // The service treats this text as the facts it may use, so the house rules travel with them.
    `HOW TO ANSWER: Speak as the assistant of ezhil.tech, warmly and in plain words. Call Ezhilarasan a developer, and his websites for businesses real-time projects. Do not name AI companies or models. If someone asks for his CGPA, marks or LeetCode count, say they are on the resume and point to /resume.`,
    `OWNER: ${bio.name || "Ezhilarasan M"} | SITE: https://ezhil.tech | CONTACT: rcbezhil18@gmail.com | WHATSAPP/PHONE: +91 87542 63278 | GITHUB: https://github.com/rcbezhil18 | LINKEDIN: https://www.linkedin.com/in/ezhilarasan--m`,
    `OBJECTIVE: ${bio.objective}`,
    `BIOGRAPHY: ${bio.biography.replace(/\n+/g, " ")}`,
    `EDUCATION:\n${eduLines}`,
    `SKILLS:\n${skillLines}`,
    `PROJECTS:\n${projectLines}`,
    `CERTIFICATIONS:\n${certLines}`,
    `ROUTES: /, /about, /projects, /projects/<id>, /skills, /certifications, /education, /design, /gallery, /resume, /contact`,
  ].join("\n\n"));
}

export function buildProjectFocusContext(project: Project): string {
  return plain([
    `Project Title: ${project.title}`,
    `Route: /projects/${project.id}`,
    `Category & Timeline: ${project.category} (${project.timeline})`,
    `Problem: ${project.problem}`,
    `Solution: ${project.solution}`,
    `How it works: ${project.architecture}`,
    `Steps: ${project.flowDiagram}`,
    `Tech Stack: ${project.techStack.join(", ")}`,
    `Key Features: ${project.features.join("; ")}`,
    project.liveUrl ? `Live URL: ${project.liveUrl}` : "",
    hasRepo(project.githubUrl) ? `GitHub URL: ${project.githubUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n"));
}
