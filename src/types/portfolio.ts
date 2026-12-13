export type ProjectTrack = "industry" | "major-hackathon" | "academic-foundation";

export type SkillCategory =
  | "languages"
  | "frontend-3d"
  | "backend-cloud"
  | "applied-ai"
  | "security-qa";

export type CertificationGroup =
  | "nptel-swayam"
  | "cloud-ai"
  | "dev-dsa"
  | "enterprise-automation"
  | "workshop"
  | "membership";

export type ExperienceType =
  | "internship"
  | "education"
  | "hackathon"
  | "competition"
  | "leadership"
  | "peer-teaching"
  | "paper";

export type EnquiryStatus = "new" | "reviewed" | "archived";

export interface ProfileSummary {
  id: string;
  name: string;
  registerNumber: string;
  programme: string;
  department: string;
  institution: string;
  studyPeriod: string;
  cgpa: string;
  location: string;
  emailPrimary: string;
  emailAcademic: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  ieeeMemberId: string;
  availabilityBadge: string;
  headline: string;
  subheadline: string;
  bio: string;
  careerObjective: string;
  lastUpdated: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  track: ProjectTrack;
  category: string;
  period: string;
  organization: string;
  badge?: string;
  featured: boolean;
  sortOrder: number;
  tags: string[];
  techStack: string[];
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  outcomes: string[];
  sdgs: string[];
  liveUrl?: string;
  githubUrl?: string;
  previewImage: string;
  evidenceImage?: string;
  databaseSchema?: string;
  flowDiagram?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  proficiency: number;
  levelLabel: string;
  years: string;
  sortOrder: number;
}

export interface CertificationItem {
  id: string;
  sNo: number;
  title: string;
  issuer: string;
  period: string;
  duration: string;
  scoreOrLevel?: string;
  group: CertificationGroup;
  sdgs: string[];
  justification: string;
  credentialUrl?: string;
  previewImage?: string;
  pdfUrl?: string;
  sortOrder: number;
}

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  title: string;
  organization: string;
  location: string;
  period: string;
  highlight?: string;
  description: string;
  skills: string[];
  sdgs: string[];
  evidenceImage?: string;
  liveUrl?: string;
  sortOrder: number;
}

export interface MetricBreakdownItem {
  label: string;
  value: string;
}

export interface CompetitiveMetric {
  id: string;
  platform: string;
  headlineValue: string;
  headlineLabel: string;
  percentileOrBadge: string;
  profileUrl?: string;
  breakdown: MetricBreakdownItem[];
  sortOrder: number;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
  preferredMethod: "email" | "whatsapp" | "phone";
  dpdpConsent: true;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface PortfolioBundle {
  profile: ProfileSummary;
  projects: ProjectItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
  experience: ExperienceItem[];
  competitive: CompetitiveMetric[];
  source: "firestore" | "seed";
}
