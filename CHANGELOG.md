# Changelog

All notable changes to this portfolio follow [Semantic Versioning](https://semver.org/).

## [4.2.0] - 2026-12-18
### Changed
- On phones and tablets both bars, and the sheet under More, are crystal: the page shows through, blurred and richer in colour, with a bright rim. Smoky on dark pages, clear on light ones.
- The top bar shows the photo and ezhil.tech only, on every screen.
- The colours of the glass are in one file, `src/styles/glass.css`. Browsers that cannot blur, and people who ask for less transparency, get plain bars.
### Fixed
- The saved light theme also applies to a wrong address under /projects, and to the colour of the phone's own bars after a reload.

## [4.1.0] - 2026-12-18
### Changed
- The bottom menu is deep black with white pictures. A white capsule glides to the chosen page and stretches on the way.
- On phones the top bar is a matching black capsule with the photo, the name, and a second line that says ezhil.tech or the page. On a computer the name has ezhil.tech under it.
- "Work" is now "Projects" everywhere. Websites built for businesses are called real-time projects.
- The assistant speaks about what a project's tools do, without naming the AI service.
### Fixed
- The cookie card no longer covers the pages under More.

## [4.0.0] - 2026-12-18
### Added
- A bottom menu on phones and tablets: Home, Work, About, Contact, and More for the other six pages. A lamp hangs on the bar and its beam swings to the page that was chosen. The three-line menu in the top bar stays.
- `tests/dock.test.tsx`, and checks in `tests/honest.test.ts` for the points below.
### Changed
- Headings use Noto Serif. The thin strokes of the old font could vanish while letters moved.
- The photo is twice as large and sharper, resampled from the same original. Nothing in it was retouched.
- Home is shorter: one line, two buttons, three projects, three numbers. The common questions are on the Contact page.
- The words present a developer first. "Full-stack" is said once on the first screen and in the search title, not on every page.
- About, Skills, Certificates, Design and Gallery have new layouts, with less scrolling on phones. The first screen fits any height.
- The footer is smaller, without the large name.
### Removed
- CGPA, school marks and the LeetCode count, everywhere except the resume.
- The name of the AI service from the chat and the terminal. The privacy page says which services answer questions.

## [3.9.0] - 2026-12-17
### Changed
- The chat, from the button to the last answer. The coder from the theme change now hosts it: he looks out of a round window, smiles and waves when pointed at, and offers help that fits the page.
- The window grows out of the button. On its stage he types while you type, and your question appears on his screen. He looks the answer up, says it word by word, and throws his arms up for good news.
- On phones the chat fills the screen and follows the keyboard.
### Added
- Answer cards: project with picture and links, all projects, certificates with verify links, skills, WhatsApp and email, resume download, studies, and a portrait. They work for Gemini's answers too.
- Lists in answers are shown as lists.
- `tests/chat.test.tsx`.

## [3.8.0] - 2026-12-17
### Removed
- The articles: pages, menu links, home section, search entries, data and database rules. Their old addresses now lead to the projects.
- The register number, and claims that nothing backed up: skill levels in per cent, years of experience, database tables and "what I learned" lists.
- "Code" buttons that only led to the GitHub profile. They come back for any project with a repository address.
### Changed
- New resume (17 December 2026), on the page and as the PDF.
- Every project, skill, certificate and policy rewritten in short, plain sentences, with facts from the resume, the certificates and the live sites.
- Alamaari Interiors links to alamaari.com.
- Titles, descriptions, profile data and the sitemap rewritten around the name, the work and the place. The sitemap now has the Design page and the pictures.
- The assistant, the terminal and the role check answer from the same data as the pages. The role check says so when little matches.
### Added
- Six certificates from the resume, and links to check them on the issuers' own sites.
- `tests/honest.test.ts`, which guards these points.
### Fixed
- The SQL (Advanced) entry showed a different HackerRank certificate.
- Wrong certificate IDs for Duke University, HackerRank, IITM Pravartak and LinkedIn Learning.

## [3.7.0] - 2026-12-17
### Changed
- New picture for shared links (`og-cover.jpg`), in the site's own design.
- Page titles no longer repeat the name, and descriptions end at a whole word.
### Security
- Next.js 16.2.10 to 16.5.3, which closes a critical advisory, with the safe updates of the packages below it.

## [3.6.1] - 2026-12-17
### Added
- The first place certificate from the RIT Project Expo (15 September 2026) on the Medflix page, in the gallery and as a stop on the education road.
### Changed
- The prizes on the About timeline carry their months and sit in order.

## [3.6.0] - 2026-12-17
### Added
- Skills: an interactive board. Choosing a skill lights up the projects and certificates that prove it; choosing a project lights up what it took. Works by touch, mouse and keyboard, and the full list is still below it.
- Articles: a drawn cover for each article on the list, the article and the home page. The cover travels from the list to the article.
- Education: a winding road from school to today, with the internship, the CTF win, the hackathon and graduation ahead. Dates come from the certificates.
### Changed
- The Articles page is laid out like a magazine, with the first article large.
### Fixed
- Two gallery captions did not match their pictures. The photo named after the Project Expo shows the Cipher Carnival CTF prize giving, and the CTF entry showed a workshop certificate; it now shows the first place certificate. The CTF photo no longer stands as proof on the Medflix page.
- Article text no longer runs off the edge on phones.

## [3.5.0] - 2026-12-17
### Added
- The navigation bar takes part in page changes. It stays above the wave, the brass line stretches across to the new link, the labels roll as the wave passes and change colour to stay readable. Below 1024 px the bar shows the name of the current page.
- During a page change the old page drifts up and the new one rises into place.
### Changed
- "Check role fit" on the resume page follows the site's design.
- Filter rows on phones are one line to swipe. The hero buttons on phones form a tidy block.
### Fixed
- The light on the resume page no longer starts with a hard edge; the About page has it too.
- The About title keeps its distance from the photo, and the LinkedIn address on the resume stays on one line.

## [3.4.0] - 2026-12-17
### Added
- Theme change scene: a coder at his desk edits `theme.ts` and the sky outside obeys each line, until "deploy" brings in the new theme. A tap or Escape skips it; reduced motion switches at once.
- Page changes: a curved wave in two colours carries the name of the next page.
- Home projects are a stack of full-screen cards. Each project's screen swings upright in 3D from a different side and the card dims as the next one covers it.
- Word-by-word statement and two sliding lines of tools on the home page.
### Changed
- The curtain now belongs to the opening only.
- Pictures open from a small window on work pages and uncover in steps in the gallery, certificates and proofs.
- The menu drops in as five columns in the current stage light. The footer rises with a curved edge and the name in full width.
### Removed
- The rope crew (`sky-crew.ts`, `sky-figures.ts`).

## [3.3.0] - 2026-12-17
### Changed
- New curtain: swept-back drapes in pearl white. They are drawn up, tied at the sides for a moment with a satin sash, then leave. The loose end swings as real cloth does, and the stage light catches the inner edge.
- Page changes, project scenes, the footer, the full-screen menu and the picture reveals use the same cloth.
- The cloth is drawn by the graphics chip from one shared surface, adjusts itself on slow devices and has a sliding version where graphics are missing.
### Fixed
- The footer year no longer causes a page error when the year changes before the next deploy.

## [3.2.0] - 2026-12-17
### Changed
- New curtain: light lilac satin flowing into sky blue, with a cleanly cut hem, pearl edges and a slim light rail. The fringe and swags are gone.
- The loading logo, the full-screen menu and the footer are restyled to suit the light cloth.
- The theme-change crew is redrawn: three smartly dressed people in a cleaner lilac and sky scene (`src/lib/motion/sky-figures.ts`).

## [3.1.0] - 2026-12-17
### Added
- Theme change scene: stagehands haul the sun, or the moon and stars, into the sky by rope, and it lands in the theme button. A tap or Escape skips it; reduced motion switches at once.
- Seven stage lights. Every opening of the curtain uses the next colour, which stays as a soft glow on the page.
### Changed
- Curtain recoloured to the original preloader silk (violet, indigo and teal over navy) with sharper folds.
- The theme button shows what is in the sky now: a moon in dark mode, a sun in light mode.

## [3.0.0] - 2026-12-17
### Added
- Velvet curtain preloader: separate pleats, brass-trimmed hem and valance, tied to real font and image loading. Full opening on the first visit of a session, 0.6 s version on later loads, plain fade for reduced motion.
- Motion kit in `src/components/motion` and `src/lib/motion`: heading, text and picture reveals, rolling buttons, ripples, brass cursor, smooth wheel scroll, curtain page changes, and project pictures that grow into their case study.
- `/design`: nine interfaces shown as design work, with click-to-copy colours.
- `tests/presentation.test.ts`: picture budgets, readable text on every project colour, and working skill links.
### Changed
- New theatre look in both themes: velvet, brass and ivory, with Bodoni Moda headings. Colours live as tokens in `globals.css`.
- Home, Projects, case studies, Skills, About, Certifications, Education, Gallery, Articles, Contact, Resume, footer and 404 redesigned. Skills link to the work that shows them in place of percentages.
- One header replaces the header plus dock. Chat, terminal and search load when first opened.
- Project pictures served as WebP in two sizes.
### Removed
- Particle background, typing effect, confetti, floating dock, and the `three`, `@react-three/*`, `gsap` and `canvas-confetti` packages.
### Security
- The FACES screenshot no longer shows that system's default password.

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
