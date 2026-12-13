# Cloud Firestore & Client Validation Data Contracts (`v2`)

All collections mirror Zod v4 validation schemas (`src/lib/validation.ts`) and Cloud Firestore Security Rules (`firestore.rules`).

---

## 1. `profile/{docId}` (Primary Document: `main`)
- **Public Read:** `true` (contains public showcase metadata & explicitly public portfolio contact details only).
- **Admin Write:** `isAdmin()` only.
- **Fields:** `id`, `name`, `registerNumber`, `programme`, `department`, `institution`, `studyPeriod`, `cgpa`, `location`, `emailPrimary` (`rcbezhil18@gmail.com`), `emailAcademic` (`953624104043@ritrjpm.ac.in`), `phone`, `githubUrl`, `linkedinUrl`, `ieeeMemberId`, `headline`, `subheadline`, `bio`, `careerObjective`, `availabilityBadge`, `lastUpdated`, `updatedAt`.

## 2. `projects/{projectId}`
- **Public Read:** `true` | **Admin Write:** `isAdmin()`
- **Fields:** `id` (slug `^[a-z0-9-]+$`), `title`, `subtitle`, `track` (`'industry' | 'major-hackathon' | 'academic-foundation'`), `category`, `period`, `organization`, `badge`, `featured` (`bool`), `sortOrder` (`int`), `tags` (`string[]`), `techStack` (`string[]`), `description`, `problem`, `solution`, `architecture`, `features` (`string[]`), `outcomes` (`string[]`), `sdgs` (`string[]`), `liveUrl`, `githubUrl`, `previewImage`, `evidenceImage`, `createdAt`, `updatedAt`.

## 3. `skills/{skillId}`
- **Public Read:** `true` | **Admin Write:** `isAdmin()`
- **Fields:** `id` (slug), `name`, `category` (`'languages' | 'frontend-3d' | 'backend-cloud' | 'applied-ai' | 'security-qa'`), `categoryLabel`, `proficiency` (`int` 1..100), `levelLabel`, `years`, `sortOrder` (`int`), `createdAt`, `updatedAt`.

## 4. `certifications/{certId}`
- **Public Read:** `true` | **Admin Write:** `isAdmin()`
- **Fields:** `id` (slug), `sNo` (`int`), `title`, `issuer`, `period`, `duration`, `scoreOrLevel`, `group` (`'nptel-swayam' | 'cloud-ai' | 'dev-dsa' | 'enterprise-automation' | 'workshop' | 'membership'`), `sdgs` (`string[]`), `justification`, `credentialUrl`, `previewImage`, `pdfUrl`, `sortOrder` (`int`), `createdAt`, `updatedAt`.

## 5. `experience/{itemId}`
- **Public Read:** `true` | **Admin Write:** `isAdmin()`
- **Fields:** `id` (slug), `type` (`'internship' | 'education' | 'hackathon' | 'competition' | 'leadership' | 'peer-teaching' | 'paper'`), `title`, `organization`, `location`, `period`, `highlight`, `description`, `skills` (`string[]`), `sdgs` (`string[]`), `evidenceImage`, `liveUrl`, `sortOrder` (`int`), `createdAt`, `updatedAt`.

## 6. `competitive/{metricId}`
- **Public Read:** `true` | **Admin Write:** `isAdmin()`
- **Fields:** `id` (slug), `platform`, `headlineValue`, `headlineLabel`, `percentileOrBadge`, `profileUrl`, `breakdown` (`Array<{ label: string; value: string }>` serialized/validated), `sortOrder` (`int`), `updatedAt`.

## 7. `enquiries/{enquiryId}` (Strictly Private Intake)
- **Public Create:** Validated anonymous/visitor `create` requiring `dpdpConsent == true`, `status == 'new'`, valid email, bounded lengths, exact allowed keys (`hasOnly`), zero client ID spoofing.
- **Admin Read / Status Update / Delete:** `isAdmin()` only; updates may modify ONLY `status` (`'new' | 'reviewed' | 'archived'`) and `updatedAt`.
- **Fields:** `id`, `name`, `email`, `subject`, `phone`, `message`, `preferredMethod` (`'email' | 'whatsapp' | 'phone'`), `dpdpConsent` (`true`), `utmSource`, `utmMedium`, `utmCampaign`, `status` (`'new'`), `createdAt`, `updatedAt`.
