# Changelog

All notable changes to this portfolio follow [Semantic Versioning](https://semver.org/).

## [2.1.0] - 2026-12-14
### Added
- Circular-cropped transparent photo favicon & Google Search entity logo suite (`favicon.ico`, `icon.svg`, `icon-48.png`, `icon-96.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `logo-ezhil.png`, `og-image.png`), replacing square `src/app/icon.jpg`.
- Full static SSR rendering across every route (`/` + `/about`, `/projects`, `/skills`, `/certifications`, `/education`, `/resume`, `/blog`, `/gallery`, `/contact`), unique per-route `<title>`/`<meta description>`/`<link rel="canonical">`, JSON-LD `@graph` (`Person`, `ProfilePage`, `WebSite`, `FAQPage`, `BreadcrumbList`, `SoftwareApplication`, `BlogPosting`), and AI-crawler grounding (`/llms.txt`, `/llms-full.txt`).
- India DPDP Act 2023 compliance pages (`/privacy`, `/terms`, `/cookies`, `/refund-policy`), unchecked-by-default contact form DPDP consent + field-level accessibility errors, UTM attribution capture, and consent-gated Firebase Analytics (`enableConsentAnalytics`).
- Sticky desktop header (`DesktopHeader`), skip-to-content link, scroll reading progress bar, back-to-top button, cookie consent banner, expandable homepage FAQ, `/admin` password visibility toggle + accessible confirmation modals, and global `@media print` rules.
- Tier-2 Edge AI Gateway hardening (`ai-gateway/src/core.ts`): `X-Request-Id` correlation, `/healthz` + `/readyz` probes, `AbortController` timeouts, exponential backoff + full jitter retries, circuit breaker (`CLOSED -> OPEN -> HALF_OPEN`), `429 Retry-After` headers, and strict CORS allowlisting.
- `docs/SYSTEM_DESIGN_110.md` mapping all 110 Backend & System Design concepts and `docs/RUNBOOK.md` incident/rollback procedures.

## [2.0.0] - 2026-12-13
### Added
- Re-architected Portfolio 2.0 on Firebase Spark Plan (`output: "export"` Static Next.js + Classic Firebase Hosting for `ezhil.tech`, Cloud Firestore, Firebase Auth, consent-gated Firebase Analytics).
- Hardened Cloud Firestore Security Rules (`firestore.rules`) authored via `firestore-rules-author`, full Firestore Admin CMS CRUD + 1-click seeding, and pre-filled WhatsApp handoff.
