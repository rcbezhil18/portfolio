import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { getFirebaseClientDb, isFirebaseConfigured } from "@/lib/firebase";
import {
  CURATED_BIO,
  CURATED_BLOGS,
  CURATED_CERTIFICATES,
  CURATED_EDUCATION,
  CURATED_GALLERY,
  CURATED_PROJECTS,
  CURATED_SKILLS,
  type BioData,
  type Blog,
  type Certificate,
  type EducationItem,
  type Enquiry,
  type GalleryItem,
  type Project,
  type Skill,
} from "@/data/curated-v1-seed";
import {
  BioSchema,
  CertificateSchema,
  ContactPayloadSchema,
  EducationSchema,
  GallerySchema,
  ProjectSchema,
  SkillSchema,
  sanitizeText,
} from "@/lib/validation";

export type {
  BioData,
  Blog,
  Certificate,
  EducationItem,
  Enquiry,
  GalleryItem,
  Project,
  Skill,
};

export { isFirebaseConfigured };

const SEED_PROJECT_IDS = new Set(CURATED_PROJECTS.map((p) => p.id));

export function getProjectDetailHref(id: string): string {
  if (SEED_PROJECT_IDS.has(id)) {
    return `/projects/${id}`;
  }
  return `/projects/view?id=${encodeURIComponent(id)}`;
}

export function buildWhatsAppHandoffUrl(data: {
  name: string;
  subject: string;
  message: string;
}): string {
  const safeName = sanitizeText(data.name);
  const safeSubject = sanitizeText(data.subject);
  const safeMessage = sanitizeText(data.message);
  const text = `Hi Ezhilarasan, I'm ${safeName}. Regarding "${safeSubject}": ${safeMessage}`;
  return `https://wa.me/918754263278?text=${encodeURIComponent(text)}`;
}

async function ensureCollectionSeeded<T extends { id: string }>(
  colName: string,
  seedItems: T[],
  skipId?: string
): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) return;
  const existing = await getDocs(collection(db, colName));
  if (!existing.empty) return;
  const now = new Date().toISOString();
  const batch = writeBatch(db);
  for (const item of seedItems) {
    if (item.id === skipId) continue;
    batch.set(doc(db, colName, item.id), { ...item, createdAt: now, updatedAt: now }, { merge: true });
  }
  await batch.commit();
}

export async function getProjects(): Promise<Project[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_PROJECTS;

  try {
    const snap = await getDocs(query(collection(db, "projects"), orderBy("sortOrder", "asc")));
    if (snap.empty) return CURATED_PROJECTS;
    return snap.docs.map((d) => d.data() as Project);
  } catch {
    return CURATED_PROJECTS;
  }
}

export async function getProjectById(id: string): Promise<Project | null> {
  const localMatch = CURATED_PROJECTS.find((p) => p.id === id) ?? null;
  const db = getFirebaseClientDb();
  if (!db || !id) return localMatch;

  try {
    const snap = await getDoc(doc(db, "projects", id));
    if (snap.exists()) return snap.data() as Project;
    return localMatch;
  } catch {
    return localMatch;
  }
}

export async function saveProject(project: Project): Promise<boolean> {
  const parsed = ProjectSchema.safeParse({
    ...project,
    id: sanitizeText(project.id).toLowerCase(),
    title: sanitizeText(project.title),
    category: sanitizeText(project.category),
    description: sanitizeText(project.description),
    problem: sanitizeText(project.problem),
    solution: sanitizeText(project.solution),
    architecture: sanitizeText(project.architecture),
    challenges: sanitizeText(project.challenges),
    futureScope: sanitizeText(project.futureScope),
    timeline: sanitizeText(project.timeline),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid project fields.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await ensureCollectionSeeded("projects", CURATED_PROJECTS, parsed.data.id);
  await setDoc(
    doc(db, "projects", parsed.data.id),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await ensureCollectionSeeded("projects", CURATED_PROJECTS, id);
  await deleteDoc(doc(db, "projects", id));
  return true;
}

export async function getSkills(): Promise<Skill[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_SKILLS;

  try {
    const snap = await getDocs(query(collection(db, "skills"), orderBy("sortOrder", "asc")));
    if (snap.empty) return CURATED_SKILLS;
    return snap.docs.map((d) => d.data() as Skill);
  } catch {
    return CURATED_SKILLS;
  }
}

export async function saveSkill(skill: Skill): Promise<boolean> {
  const parsed = SkillSchema.safeParse({
    ...skill,
    id: sanitizeText(skill.id).toLowerCase(),
    name: sanitizeText(skill.name),
    status: sanitizeText(skill.status),
    years: sanitizeText(skill.years),
    category: sanitizeText(skill.category),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid skill fields.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await ensureCollectionSeeded("skills", CURATED_SKILLS, parsed.data.id);
  await setDoc(
    doc(db, "skills", parsed.data.id),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

export async function deleteSkill(id: string): Promise<boolean> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await ensureCollectionSeeded("skills", CURATED_SKILLS, id);
  await deleteDoc(doc(db, "skills", id));
  return true;
}

export async function getEducation(): Promise<EducationItem[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_EDUCATION;

  try {
    const snap = await getDocs(query(collection(db, "education"), orderBy("sortOrder", "asc")));
    if (snap.empty) return CURATED_EDUCATION;
    return snap.docs.map((d) => d.data() as EducationItem);
  } catch {
    return CURATED_EDUCATION;
  }
}

export async function saveEducation(edu: EducationItem): Promise<boolean> {
  const parsed = EducationSchema.safeParse({
    ...edu,
    id: sanitizeText(edu.id).toLowerCase(),
    degree: sanitizeText(edu.degree),
    institution: sanitizeText(edu.institution),
    location: sanitizeText(edu.location),
    duration: sanitizeText(edu.duration),
    score: sanitizeText(edu.score),
    scoreLabel: sanitizeText(edu.scoreLabel),
    coursework: sanitizeText(edu.coursework),
    achievements: sanitizeText(edu.achievements),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid education fields.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await ensureCollectionSeeded("education", CURATED_EDUCATION, parsed.data.id);
  await setDoc(
    doc(db, "education", parsed.data.id),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

export async function deleteEducation(id: string): Promise<boolean> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await ensureCollectionSeeded("education", CURATED_EDUCATION, id);
  await deleteDoc(doc(db, "education", id));
  return true;
}

export async function getBio(): Promise<BioData> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_BIO;

  try {
    const snap = await getDoc(doc(db, "bio", "main"));
    if (snap.exists()) return snap.data() as BioData;
    return CURATED_BIO;
  } catch {
    return CURATED_BIO;
  }
}

export async function saveBio(bio: BioData): Promise<boolean> {
  const parsed = BioSchema.safeParse({
    id: "main",
    name: bio.name ? sanitizeText(bio.name) : "Ezhilarasan M",
    objective: sanitizeText(bio.objective),
    biography: sanitizeText(bio.biography),
    gpaValue: sanitizeText(bio.gpaValue),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid bio data.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await setDoc(
    doc(db, "bio", "main"),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

const LEGACY_CERT_PREVIEW_IMAGES: Record<string, string> = {
  "/certificates/nptel-dsa-java.pdf": "/certificates/nptel-dsa-java.webp",
  "/certificates/coursera-duke-cloud.pdf": "/certificates/coursera-duke-cloud.webp",
  "/certificates/celonis-rising-star.pdf": "/certificates/celonis-rising-star.webp",
};

export async function getCertifications(): Promise<Certificate[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_CERTIFICATES;

  try {
    const snap = await getDocs(query(collection(db, "certificates"), orderBy("sortOrder", "asc")));
    if (snap.empty) return CURATED_CERTIFICATES;
    return snap.docs.map((d) => {
      const cert = d.data() as Certificate;
      const upgradedPreview = LEGACY_CERT_PREVIEW_IMAGES[cert.previewUrl];
      return upgradedPreview ? { ...cert, previewUrl: upgradedPreview } : cert;
    });
  } catch {
    return CURATED_CERTIFICATES;
  }
}

export async function saveCertificate(cert: Certificate): Promise<boolean> {
  const parsed = CertificateSchema.safeParse({
    ...cert,
    id: sanitizeText(cert.id).toLowerCase(),
    title: sanitizeText(cert.title),
    issuer: sanitizeText(cert.issuer),
    date: sanitizeText(cert.date),
    credentialId: sanitizeText(cert.credentialId),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid certificate fields.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await ensureCollectionSeeded("certificates", CURATED_CERTIFICATES, parsed.data.id);
  await setDoc(
    doc(db, "certificates", parsed.data.id),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

export async function deleteCertificate(id: string): Promise<boolean> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await ensureCollectionSeeded("certificates", CURATED_CERTIFICATES, id);
  await deleteDoc(doc(db, "certificates", id));
  return true;
}

export async function getGallery(): Promise<GalleryItem[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_GALLERY;

  try {
    const snap = await getDocs(query(collection(db, "gallery"), orderBy("sortOrder", "asc")));
    if (snap.empty) return CURATED_GALLERY;
    return snap.docs.map((d) => d.data() as GalleryItem);
  } catch {
    return CURATED_GALLERY;
  }
}

export async function saveGalleryItem(item: GalleryItem): Promise<boolean> {
  const parsed = GallerySchema.safeParse({
    ...item,
    id: sanitizeText(item.id).toLowerCase(),
    title: sanitizeText(item.title),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid gallery item.");
  }

  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  await setDoc(
    doc(db, "gallery", parsed.data.id),
    { ...parsed.data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return true;
}

export async function getBlogs(): Promise<Blog[]> {
  const db = getFirebaseClientDb();
  if (!db) return CURATED_BLOGS;

  try {
    const snap = await getDocs(collection(db, "blogs"));
    if (snap.empty) return CURATED_BLOGS;
    return snap.docs.map((d) => d.data() as Blog);
  } catch {
    return CURATED_BLOGS;
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const localMatch = CURATED_BLOGS.find((b) => b.slug === slug) ?? null;
  const db = getFirebaseClientDb();
  if (!db || !slug) return localMatch;

  try {
    const snap = await getDoc(doc(db, "blogs", slug));
    if (snap.exists()) return snap.data() as Blog;
    return localMatch;
  } catch {
    return localMatch;
  }
}

export async function saveEnquiry(payload: {
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
  method: string;
  dpdpConsent: boolean;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}): Promise<{ ok: boolean; message: string; whatsappUrl?: string }> {
  const parsed = ContactPayloadSchema.safeParse({
    name: sanitizeText(payload.name),
    email: sanitizeText(payload.email),
    subject: sanitizeText(payload.subject),
    phone: sanitizeText(payload.phone || ""),
    message: sanitizeText(payload.message),
    method: payload.method === "whatsapp" || payload.method === "phone" ? payload.method : "email",
    dpdpConsent: payload.dpdpConsent,
    utmSource: sanitizeText(payload.utmSource || "").slice(0, 80),
    utmMedium: sanitizeText(payload.utmMedium || "").slice(0, 80),
    utmCampaign: sanitizeText(payload.utmCampaign || "").slice(0, 80),
    utmTerm: sanitizeText(payload.utmTerm || "").slice(0, 80),
    utmContent: sanitizeText(payload.utmContent || "").slice(0, 80),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message || "Please check all required fields.",
    };
  }

  const data = parsed.data;
  const now = new Date().toISOString();
  const db = getFirebaseClientDb();

  let dbSaved = false;
  if (db) {
    try {
      const ref = doc(collection(db, "enquiries"));
      await setDoc(ref, {
        id: ref.id,
        name: data.name,
        email: data.email,
        subject: data.subject,
        phone: data.phone,
        message: data.message,
        method: data.method,
        dpdpConsent: data.dpdpConsent,
        utmSource: data.utmSource,
        utmMedium: data.utmMedium,
        utmCampaign: data.utmCampaign,
        utmTerm: data.utmTerm,
        utmContent: data.utmContent,
        createdAt: now,
      });
      dbSaved = true;
    } catch (err) {
      console.warn("Firestore enquiry write skipped:", err);
    }
  }

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";
  if (web3Key) {
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          name: data.name,
          email: data.email,
          subject: `[ezhil.tech] ${data.subject}`,
          message: `${data.message}\n\nPreferred: ${data.method}\nPhone: ${data.phone || "N/A"}\nDPDP Consent: Accepted${data.utmSource ? `\nUTM Source: ${data.utmSource}` : ""}`,
        }),
      });
    } catch {
      // Non-fatal webhook attempt
    }
  }

  return {
    ok: true,
    message: dbSaved
      ? "Message saved to Cloud Firestore! Ezhilarasan will reply shortly."
      : "Message prepared cleanly! Use WhatsApp below for immediate delivery.",
    whatsappUrl: buildWhatsAppHandoffUrl(data),
  };
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const db = getFirebaseClientDb();
  if (!db) return [];

  const snap = await getDocs(query(collection(db, "enquiries"), orderBy("createdAt", "desc")));
  return snap.docs.map((d) => d.data() as Enquiry);
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "enquiries", id));
  return true;
}

export async function seedCuratedFirestore(): Promise<{
  projects: number;
  skills: number;
  education: number;
  certificates: number;
  gallery: number;
  blogs: number;
}> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  const now = new Date().toISOString();
  const batch = writeBatch(db);

  batch.set(doc(db, "bio", "main"), { ...CURATED_BIO, id: "main", updatedAt: now }, { merge: true });

  for (const p of CURATED_PROJECTS) {
    batch.set(doc(db, "projects", p.id), { ...p, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const s of CURATED_SKILLS) {
    batch.set(doc(db, "skills", s.id), { ...s, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const e of CURATED_EDUCATION) {
    batch.set(doc(db, "education", e.id), { ...e, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const c of CURATED_CERTIFICATES) {
    batch.set(doc(db, "certificates", c.id), { ...c, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const g of CURATED_GALLERY) {
    batch.set(doc(db, "gallery", g.id), { ...g, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const b of CURATED_BLOGS) {
    batch.set(doc(db, "blogs", b.slug), { ...b, updatedAt: now }, { merge: true });
  }

  await batch.commit();

  return {
    projects: CURATED_PROJECTS.length,
    skills: CURATED_SKILLS.length,
    education: CURATED_EDUCATION.length,
    certificates: CURATED_CERTIFICATES.length,
    gallery: CURATED_GALLERY.length,
    blogs: CURATED_BLOGS.length,
  };
}
