import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { getFirebaseClientDb } from "@/lib/firebase";
import {
  CERTIFICATIONS_SEED,
  COMPETITIVE_METRICS_SEED,
  EXPERIENCE_SEED,
  PROFILE_SEED,
  PROJECTS_SEED,
  SKILLS_SEED,
} from "@/data/portfolio-seed";
import {
  CertificationItem,
  CompetitiveMetric,
  EnquiryRecord,
  EnquiryStatus,
  ExperienceItem,
  PortfolioBundle,
  ProfileSummary,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";
import {
  CertificationSchema,
  CompetitiveMetricSchema,
  ContactPayloadSchema,
  ExperienceSchema,
  ProfileSchema,
  ProjectSchema,
  SkillSchema,
  sanitizeText,
} from "@/lib/validation";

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

export async function fetchPortfolioBundle(): Promise<PortfolioBundle> {
  const db = getFirebaseClientDb();
  if (!db) {
    return {
      profile: PROFILE_SEED,
      projects: PROJECTS_SEED,
      skills: SKILLS_SEED,
      certifications: CERTIFICATIONS_SEED,
      experience: EXPERIENCE_SEED,
      competitive: COMPETITIVE_METRICS_SEED,
      source: "seed",
    };
  }

  try {
    const [projSnap, skillSnap, certSnap, expSnap, compSnap, profSnap] = await Promise.all([
      getDocs(query(collection(db, "projects"), orderBy("sortOrder", "asc"))),
      getDocs(query(collection(db, "skills"), orderBy("sortOrder", "asc"))),
      getDocs(query(collection(db, "certifications"), orderBy("sortOrder", "asc"))),
      getDocs(query(collection(db, "experience"), orderBy("sortOrder", "asc"))),
      getDocs(query(collection(db, "competitive"), orderBy("sortOrder", "asc"))),
      getDoc(doc(db, "profile", "main")),
    ]);

    const projects = projSnap.empty
      ? PROJECTS_SEED
      : (projSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as ProjectItem[]);

    const skills = skillSnap.empty
      ? SKILLS_SEED
      : (skillSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as SkillItem[]);

    const certifications = certSnap.empty
      ? CERTIFICATIONS_SEED
      : (certSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as CertificationItem[]);

    const experience = expSnap.empty
      ? EXPERIENCE_SEED
      : (expSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as ExperienceItem[]);

    const competitive = compSnap.empty
      ? COMPETITIVE_METRICS_SEED
      : (compSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as CompetitiveMetric[]);

    const profile = profSnap.exists()
      ? ({ ...PROFILE_SEED, ...profSnap.data(), id: profSnap.id } as ProfileSummary)
      : PROFILE_SEED;

    return {
      profile,
      projects,
      skills,
      certifications,
      experience,
      competitive,
      source: projSnap.empty && profSnap.exists() === false ? "seed" : "firestore",
    };
  } catch {
    return {
      profile: PROFILE_SEED,
      projects: PROJECTS_SEED,
      skills: SKILLS_SEED,
      certifications: CERTIFICATIONS_SEED,
      experience: EXPERIENCE_SEED,
      competitive: COMPETITIVE_METRICS_SEED,
      source: "seed",
    };
  }
}

export async function fetchSingleProject(id: string): Promise<ProjectItem | null> {
  const seedMatch = PROJECTS_SEED.find((p) => p.id === id) || null;
  const db = getFirebaseClientDb();
  if (!db) return seedMatch;

  try {
    const snap = await getDoc(doc(db, "projects", id));
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as ProjectItem;
    }
  } catch {
    // Fallback cleanly to seed if Firestore offline or rule blocked
  }
  return seedMatch;
}

export async function submitPublicEnquiry(rawInput: unknown): Promise<{
  ok: boolean;
  message: string;
  enquiryId?: string;
  emailDispatched?: boolean;
  whatsappUrl?: string;
}> {
  const parsed = ContactPayloadSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message || "Please verify all required fields.",
    };
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return {
      ok: true,
      message: "Enquiry received successfully.",
    };
  }

  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `enq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const record: EnquiryRecord = {
    id,
    name: sanitizeText(data.name),
    email: data.email.toLowerCase(),
    subject: sanitizeText(data.subject),
    phone: sanitizeText(data.phone || ""),
    message: sanitizeText(data.message),
    preferredMethod: data.preferredMethod,
    dpdpConsent: true,
    utmSource: sanitizeText(data.utmSource || ""),
    utmMedium: sanitizeText(data.utmMedium || ""),
    utmCampaign: sanitizeText(data.utmCampaign || ""),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  let savedFirestore = false;
  const db = getFirebaseClientDb();
  if (db) {
    try {
      await setDoc(doc(db, "enquiries", record.id), record);
      savedFirestore = true;
    } catch {
      savedFirestore = false;
    }
  }

  let emailDispatched = false;
  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (web3Key && web3Key.trim().length > 0) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key.trim(),
          name: record.name,
          email: record.email,
          subject: `[Portfolio 2.0] ${record.subject}`,
          message: `Channel: ${record.preferredMethod}\nPhone: ${record.phone || "N/A"}\nUTM: ${record.utmSource || "direct"}\n\n${record.message}`,
        }),
        signal: AbortSignal.timeout(5000),
      });
      emailDispatched = res.ok;
    } catch {
      emailDispatched = false;
    }
  }

  if (!savedFirestore && !emailDispatched) {
    return {
      ok: false,
      message:
        "Could not persist enquiry to Cloud Firestore. Please verify rules or message directly via WhatsApp.",
      whatsappUrl: buildWhatsAppHandoffUrl(record),
    };
  }

  return {
    ok: true,
    enquiryId: record.id,
    emailDispatched,
    whatsappUrl: buildWhatsAppHandoffUrl(record),
    message:
      "Message saved cleanly in Cloud Firestore. Use the WhatsApp option below for instant direct chat if urgent.",
  };
}

// ── ADMIN CMS FIRESTORE CRUD ──

export async function adminSaveProfile(profile: ProfileSummary): Promise<ProfileSummary> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = ProfileSchema.parse(profile);
  const payload = { ...validated, id: "main", updatedAt: new Date().toISOString() };
  await setDoc(doc(db, "profile", "main"), payload, { merge: true });
  return validated;
}

export async function adminUpsertProject(project: ProjectItem): Promise<ProjectItem> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = ProjectSchema.parse(project);
  const payload = {
    ...validated,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db, "projects", validated.id), payload, { merge: true });
  return validated;
}

export async function adminDeleteProject(id: string): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "projects", id));
}

export async function adminUpsertSkill(skill: SkillItem): Promise<SkillItem> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = SkillSchema.parse(skill);
  const payload = {
    ...validated,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db, "skills", validated.id), payload, { merge: true });
  return validated;
}

export async function adminDeleteSkill(id: string): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "skills", id));
}

export async function adminUpsertCertification(cert: CertificationItem): Promise<CertificationItem> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = CertificationSchema.parse(cert);
  const payload = {
    ...validated,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db, "certifications", validated.id), payload, { merge: true });
  return validated;
}

export async function adminDeleteCertification(id: string): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "certifications", id));
}

export async function adminUpsertExperience(exp: ExperienceItem): Promise<ExperienceItem> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = ExperienceSchema.parse(exp);
  const payload = {
    ...validated,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db, "experience", validated.id), payload, { merge: true });
  return validated;
}

export async function adminDeleteExperience(id: string): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "experience", id));
}

export async function adminUpsertCompetitive(metric: CompetitiveMetric): Promise<CompetitiveMetric> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  const validated = CompetitiveMetricSchema.parse(metric);
  await setDoc(
    doc(db, "competitive", validated.id),
    { ...validated, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  return validated;
}

export async function adminFetchEnquiries(): Promise<EnquiryRecord[]> {
  const db = getFirebaseClientDb();
  if (!db) return [];
  const snap = await getDocs(query(collection(db, "enquiries"), orderBy("createdAt", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as EnquiryRecord[];
}

export async function adminUpdateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await updateDoc(doc(db, "enquiries", id), {
    status,
    updatedAt: new Date().toISOString(),
  });
}

export async function adminDeleteEnquiry(id: string): Promise<void> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");
  await deleteDoc(doc(db, "enquiries", id));
}

export async function adminSeedAllCollections(): Promise<{
  projects: number;
  skills: number;
  certifications: number;
  experience: number;
  competitive: number;
}> {
  const db = getFirebaseClientDb();
  if (!db) throw new Error("Firebase is not initialized.");

  const now = new Date().toISOString();
  const batch = writeBatch(db);

  batch.set(doc(db, "profile", "main"), { ...PROFILE_SEED, updatedAt: now }, { merge: true });

  for (const p of PROJECTS_SEED) {
    batch.set(doc(db, "projects", p.id), { ...p, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const s of SKILLS_SEED) {
    batch.set(doc(db, "skills", s.id), { ...s, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const c of CERTIFICATIONS_SEED) {
    batch.set(doc(db, "certifications", c.id), { ...c, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const e of EXPERIENCE_SEED) {
    batch.set(doc(db, "experience", e.id), { ...e, createdAt: now, updatedAt: now }, { merge: true });
  }
  for (const m of COMPETITIVE_METRICS_SEED) {
    batch.set(doc(db, "competitive", m.id), { ...m, updatedAt: now }, { merge: true });
  }

  await batch.commit();

  return {
    projects: PROJECTS_SEED.length,
    skills: SKILLS_SEED.length,
    certifications: CERTIFICATIONS_SEED.length,
    experience: EXPERIENCE_SEED.length,
    competitive: COMPETITIVE_METRICS_SEED.length,
  };
}
