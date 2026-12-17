# Product Requirements Document (PRD) - Ezhilarasan M Portfolio 2.0

**Version:** 2.0.0  
**Tier Classification:** Tier 2 (Full-Stack Public Showcase + Cloud Firestore CMS + Firebase Auth)  
**Canonical Domain:** `https://ezhil.tech`  
**Firebase Project:** `ezhil-tech` (Spark Plan - $0/month)

---

## 1. Problem & Goal

Portfolio v1 (`D:\Source Codes\portfolio`, July 2026) contains outdated 2nd-year academic metrics, 4 legacy mock projects, hardcoded demo admin auth, and localStorage/Supabase stubs. Portfolio 2.0 replaces v1 with an Awwwards-inspired **Tactile Obsidian & Live Showcase** web application grounded 100% in verified December 2026 records from `D:\Source Codes\clg-docx` (`Ezhilarasan_M_Resume_ATS.docx`, `Ezhil_Student_Portfolio_SDG.docx`, and `AJ Solutions` internship documentation).

## 2. Personas & Core Workflows

1. **Engineering Recruiters & Hiring Managers:**
   - Scan above-the-fold proof, LeetCode (222 solved, Beats 94.2%) and Gradious (100%) benchmarks, AJ Solutions full-stack internship, and B.E. CSE (CGPA 7.57, Batch 2024-2028) record.
   - Inspect live deployed systems, system architecture flows, verified certificate scans/PDFs (34 online courses + 5 workshops + IEEE `#102259844`), and download or print the ATS Resume PDF.
2. **Freelance Clients & Business Founders:**
   - Evaluate 5 live client production systems (`alamaari.com`, `annapoornamithai.in`, `crackersfalls.in`, `rbksivakasi.in`, `amirthamdoc.in`) with real UI screenshots and measurable performance/business outcomes.
   - Submit project briefs via Contact with instant Cloud Firestore capture, email alert, and 1-click pre-filled WhatsApp handoff (`+91 87542 63278`).
3. **Portfolio Owner (`ezhil-tech` Admin):**
   - Sign in on `/admin` via **Firebase Authentication** (Google Sign-In or Email/Password allowlisted in `firestore.rules`).
   - Run 1-click Firestore seeding and perform full Create/Read/Update/Delete across Profile/Bio, Projects, Skills, Certifications, Experience, Competitive Metrics, and Enquiries Inbox.

## 3. Core Architecture Constraints

- **100% Spark Plan Free Tier:** Static Next.js 16 export (`output: "export"`) deployed to **Firebase Hosting** (`out/`) with custom domain `ezhil.tech`. Zero Blaze-only App Hosting or Cloud Functions.
- **Dedicated Desktop & Mobile Codebases:** Every route splits cleanly into dedicated desktop (`src/views/desktop/*.desktop.tsx`, `src/styles/desktop.css`) and mobile (`src/views/mobile/*.mobile.tsx`, `src/styles/mobile.css`) views orchestrated by a static-safe `DualView` switcher and `ViewportProvider` (zero SSR `headers()`).
- **Focused 7-Route Core + Admin & Legal:** `/`, `/projects` (+ `/projects/[id]`, `/projects/view`), `/skills`, `/experience`, `/certifications`, `/resume`, `/contact`, `/admin`, `/privacy`, `/terms`, `/cookies`, `/404`, `robots.txt`, `sitemap.xml`, plus `Ctrl+K` Command Palette and Interactive Dev Terminal (`~`).

## 4. Compliance & Non-Functional Requirements

- **India DPDP Act Compliance:** Dedicated `/privacy`, `/terms`, `/cookies` pages, unchecked-by-default Contact DPDP consent checkbox, consent-gated Firebase Analytics (`G-Y2QKK4XE9J`), and Grievance Officer disclosure (`rcbezhil18@gmail.com`).
- **AppSec & Layout Quality:** Zero hardcoded secrets in source or Git history, zero em-dashes (`—`) in UI copy, WCAG AA contrast across Dark/Light themes, zero horizontal overflow across `375px`, `390px`, `768px`, and `1440px` viewports.
