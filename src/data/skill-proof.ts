import { CURATED_CERTIFICATES, CURATED_PROJECTS, type Skill } from "./curated-v1-seed";
import { visualOf } from "./project-visuals";

/** Words in a project's stack that count as evidence for a skill. */
const STACK_WORDS: Record<string, string[]> = {
  "sk-java": [],
  "sk-c": [],
  "sk-git": [],
  "sk-testing": [],
  "sk-security": [],
  "sk-mongo": [],
  "sk-ts": ["typescript"],
  "sk-python": ["scikit"],
  "sk-sql": ["postgresql"],
  "sk-next": ["next.js", "react"],
  "sk-tailwind": ["tailwind"],
  "sk-three": ["three.js"],
  "sk-tanstack": ["tanstack", "vite"],
  "sk-node": ["node.js", "express"],
  "sk-firebase": ["firebase", "firestore"],
  "sk-postgres": ["postgresql"],
  "sk-shopify": ["shopify"],
  "sk-gemini": ["gemini"],
  "sk-mediapipe": ["mediapipe", "scikit"],
};
const CERT_WORDS: Record<string, RegExp> = {
  "sk-java": /java\b/i,
  "sk-python": /python/i,
  "sk-sql": /\bsql\b/i,
  "sk-mongo": /mongodb/i,
  "sk-security": /endpoint/i,
};

export interface Proof {
  label: string;
  href: string;
}

const wordsOf = (skill: Skill) =>
  STACK_WORDS[skill.id] ??
  skill.name
    .replace(/\(.*?\)/g, "")
    .split(/[&,/]/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 2);

/** The projects and certificates that back a skill up. */
export function proofOf(skill: Skill): Proof[] {
  const words = wordsOf(skill);
  const projects = CURATED_PROJECTS.filter((p) =>
    [...p.techStack, ...p.tags].some((t) => words.some((w) => t.toLowerCase().includes(w)))
  ).map((p) => ({ label: visualOf(p).name, href: `/projects/${p.id}` }));
  const test = CERT_WORDS[skill.id];
  const certs = test && CURATED_CERTIFICATES.some((c) => test.test(c.title)) ? [{ label: "Certificate", href: "/certifications" }] : [];
  return [...projects, ...certs];
}

/** "Java (NPTEL ...)" becomes a name and a note. */
export function splitName(name: string): { name: string; note?: string } {
  const m = /^(.*?)\s*\((.+)\)\s*$/.exec(name);
  return m ? { name: m[1], note: m[2] } : { name };
}

/** Names short enough for the map on a phone. */
const SHORT: Record<string, string> = {
  "sk-ts": "TypeScript",
  "sk-next": "React & Next.js",
  "sk-tanstack": "TanStack & Vite",
  "sk-security": "Endpoint security",
  "sk-node": "Node & REST APIs",
  "sk-firebase": "Firebase",
  "sk-postgres": "PostgreSQL",
  "sk-mediapipe": "MediaPipe & ML",
};

export interface MapSkill {
  id: string;
  short: string;
  name: string;
  note: string;
  proof: Proof[];
}
export interface MapWork {
  href: string;
  name: string;
  line: string;
  image?: string;
}

/** Both sides of the skill map. Skills without public proof stay in the list below it. */
export function skillMap(skills: Skill[]): { skills: MapSkill[]; works: MapWork[] } {
  const left = skills
    .map((s) => {
      const { name, note } = splitName(s.name);
      return { id: s.id, short: SHORT[s.id] ?? name, name, note: note ?? "", proof: proofOf(s) };
    })
    .filter((s) => s.proof.length > 0);
  const used = new Set(left.flatMap((s) => s.proof.map((p) => p.href)));
  const works: MapWork[] = CURATED_PROJECTS.map((p) => ({ href: `/projects/${p.id}`, name: visualOf(p).name, line: visualOf(p).line, image: p.image }));
  works.push({ href: "/certifications", name: "Certificates", line: "Exams and courses, with the originals" });
  return { skills: left, works: works.filter((w) => used.has(w.href)) };
}
