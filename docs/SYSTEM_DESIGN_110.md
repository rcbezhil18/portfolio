# Backend & System Design Architecture Matrix (110 Concepts — `ezhil.tech`)

**Project Tier:** Tier 2 (Next.js 16 Static Export on Firebase Spark Hosting + Cloud Firestore + Firebase Auth + Cloudflare Workers AI Gateway)
**Last Updated:** 2026-12-14

This document maps all **110 Backend & System Design concepts** against `ezhil.tech` and its sibling production systems (`ai-gateway`, Cloud Firestore, ExamSeat PostgreSQL, Medflix, FACES), separating active production controls from Tier-3 multi-region/microservice patterns intentionally excluded on the $0/mo Spark + Serverless architecture.

---

## 1. API & Traffic Management (1–10)
1. **Rate Limiting** — Implemented (`ai-gateway/src/core.ts` sliding-window IP limiter returning `429`, `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`; Contact form uses arithmetic human-check + DPDP consent + Zod bounds).
2. **Caching** — Implemented (`firebase.json` immutable `max-age=31536000` for `/_next/static/**`, 30d SWR for media/icons, `no-store` for AI Gateway JSON).
3. **Load Balancing** — Platform-managed via Firebase Hosting Anycast CDN & Cloudflare Workers edge routing (stateless isolates, zero sticky sessions).
4. **Reverse Proxies** — Platform-managed edge TLS termination at Firebase Hosting & Cloudflare edge; trusted `CF-Connecting-IP` extraction in `ai-gateway`.
5. **API Gateways** — Implemented (`ai-gateway/` Cloudflare Worker centralizing CORS, payload size caps, rate limits, auth verification, and structured Gemini schema routing).
6. **API Versioning** — Implemented (`/v1/chat`, `/v1/match-jd`, `/v1/polish-contact`, `/v1/admin-copilot` with `Deprecation: true` + `Link` headers on legacy root POST `/`).
7. **Webhooks** — Applied in outbound Form notification (`api.web3forms.com` non-fatal fire-and-forget); no inbound webhook endpoints exposed on static origin.
8. **gRPC** — N/A (Tier 3 internal microservices; `ezhil.tech` uses HTTPS JSON REST + Gemini Interactions API + Firestore SDK).
9. **HTTP/2 & HTTP/3** — Platform-served via Firebase Hosting and Cloudflare Workers edge (TLS 1.2/1.3, HSTS preload).
10. **TCP vs UDP** — HTTPS/TLS over TCP + HTTP/3 QUIC (UDP) handled seamlessly at Firebase & Cloudflare edge.

## 2. Resilience & Fault Tolerance (11–19)
11. **Circuit Breakers** — Implemented (`ai-gateway/src/core.ts` `CLOSED -> OPEN -> HALF_OPEN` breaker tripping after 5 consecutive upstream failures for 30s cooldown, triggering instant client deterministic fallback).
12. **Timeouts** — Implemented (`AbortController` timeouts: `8500ms` on Gemini upstream, `4000ms` on Google JWKS fetch, `9000–15000ms` on client `postGatewayJson`).
13. **Retries** — Implemented (bounded max 3 attempts only on transient `429`/`503`/network aborts).
14. **Exponential Backoff** — Implemented (`computeFullJitterBackoffMs` randomized full jitter preventing thundering-herd upstream bursts).
15. **Idempotency** — Implemented in Firestore CMS mutations (`setDoc(..., { merge: true })` keyed by deterministic slug IDs) and FACES/Medflix (`runTransaction` / `writeBatch`).
16. **Backpressure** — Implemented (`64KB` Content-Length & raw body size enforcement returning `413`, bounded chat history slice `-6`, bounded prompt lengths, rate limit `429`).
17. **Failover** — Implemented client-side (`ai-client.ts` seamlessly degrades from live Gemini Worker to deterministic `chatbot.ts` & local JD matcher; `supabase.ts` falls back to `CURATED_*` seed if Firestore is unreachable).
18. **Health Checks** — Implemented (`GET /health` & `GET /healthz` returning `200` liveness JSON with `X-Request-Id`).
19. **Liveness & Readiness Probes** — Implemented (`/healthz` liveness separated from `/readyz` readiness verifying `GEMINI_API_KEY` and `circuitState !== "OPEN"`).

## 3. Messaging & Async (20–26)
20. **Message Queues** — N/A on Spark static export (zero Blaze Cloud Functions; Contact handoffs run directly + async Web3Forms webhook).
21. **Pub/Sub** — Client event bus (`window.dispatchEvent("ezhil:theme-change")`, `"ezhil:open-ai"`) decouples UI shells without tight coupling.
22. **Event-Driven Architecture** — N/A (Tier 3 domain outbox; handled via direct Firestore writes on Spark).
23. **Distributed Transactions** — Replaced with single-database Firestore ACID `runTransaction` / `writeBatch` (Medflix & FACES) and PostgreSQL transactions (ExamSeat).
24. **Saga Pattern** — N/A (single Firestore/Worker call scope).
25. **Dead Letter Queues** — N/A (no async message broker on portfolio tier).
26. **Cron Jobs** — Automated CI builds on push; zero background cron daemons required for portfolio showcase.

## 4. Real-time & Communication (27–29)
27. **WebSockets** — Managed internally by Firestore client SDK (`wss://*.firebaseio.com` allowlisted in CSP) when live reads occur.
28. **Long Polling** — N/A (handled natively by Firestore transport fallback).
29. **Server-Sent Events** — N/A (Gateway returns compact structured JSON `< 1500ms`).

## 5. Database & Storage (30–39)
30. **Database Indexing** — Implemented (`firestore.indexes.json` composite/sort indexes matching `orderBy("sortOrder", "asc")` & `orderBy("createdAt", "desc")`).
31. **Query Optimization** — Implemented (bounded collections, small static-first seed hydration eliminating cold-blank skeletons).
32. **N+1 Queries** — Implemented (`Promise.all` parallel collection fetches in `admin` & `resume`, single-query collection reads).
33. **Connection Pooling** — Managed by Cloud Firestore & Cloudflare `fetch` keep-alive pools (and PostgreSQL pooler in ExamSeat).
34. **Read Replicas** — Platform-managed multi-zone replication inside Cloud Firestore.
35. **Sharding** — N/A (single portfolio dataset < 1MB; Firestore scales automatically).
36. **Partitioning** — Logical collection separation (`bio`, `projects`, `skills`, `education`, `certificates`, `gallery`, `blogs`, `enquiries`).
37. **Replication** — Platform-managed Cloud Firestore regional replication.
38. **Database Migrations** — Schema-versioned via `firestore.rules`, `firestore.indexes.json`, and Zod schemas (`src/lib/validation.ts`).
39. **Schema Versioning** — Tracked via `docs/DATA_CONTRACTS.md` & deterministic 1-click idempotent seeding (`seedCuratedFirestore`).

## 6. Distributed Systems (40–51)
40. **Service Discovery** — Platform DNS (`ezhil.tech`, `ezhil-tech-ai-gateway.ezhil-tech.workers.dev`).
41. **Leader Election** — N/A (stateless Workers & static CDN).
42. **CAP Theorem** — CP for Admin writes & `enquiries` via Firestore strong consistency; AP edge caching for static HTML/assets.
43. **Eventual Consistency** — Static build renders `CURATED_*` immediately, then silently reconciles live Firestore CMS edits in `useEffect`.
44. **Optimistic Locking** — Managed via Firestore `updatedAt` timestamps and `merge: true` rules.
45. **Pessimistic Locking** — Applied in Medflix `runTransaction` stock checks (portfolio CMS uses standard admin writes).
46. **Distributed Locks** — N/A (single owner admin console).
47. **Race Conditions** — Prevented via `useEffect` `active` cancellation flags, `isPending` submission locks, and Firestore atomic batches.
48. **Deadlocks** — Eliminated by single-doc or single-batch writes with no nested multi-lock ordering.
49. **Network Partitions** — Handled via `NetworkStatusBanner`, `CURATED_*` offline fallback, and deterministic local AI fallback.
50. **Clock Skew** — Server UTC ISO-8601 strings; `verifyFirebaseAdminToken` validates JWT `exp` cleanly against Google JWKS.
51. **DNS** — Custom domain `ezhil.tech` with SSL/HTTPS, CAA/SPF/DMARC domain hygiene, and canonical host `https://ezhil.tech`.

## 7. Performance & Scaling (52–66)
52. **Autoscaling** — Serverless edge autoscaling on Firebase Hosting CDN and Cloudflare Workers.
53. **Horizontal Scaling** — 100% stateless frontend & Worker isolates (no server local disk state).
54. **Vertical Scaling** — N/A (serverless edge compute).
55. **CDN** — Global Firebase Hosting CDN serving `out/` static bundles & WebP/PNG/SVG media.
56. **Edge Caching** — Configured in `firebase.json` (`/_next/static/**` immutable 1yr, images 30d SWR, discovery files 1h SWR).
57. **Cache Invalidation** — Content-hashed Next.js asset chunks + atomic Firebase Hosting deploys + explicit version bumps.
58. **Memory Leaks** — `useEffect` cleanup handlers for timers, event listeners, `AbortController` timeouts, and `rAF` particle canvas loops; bounded rate-limit map pruning (`> 2000` keys).
59. **Garbage Collection** — Small bounded JSON payloads (`<= 64KB`), capped particle counts (`<= 120`), no large in-memory buffers.
60. **Thread Safety** — Stateless request handlers; zero shared mutable cross-request user state.
61. **Latency** — Parallel `Promise.all` reads, zero `opacity: 0` hero LCP blockers, self-hosted `@fontsource` fonts (zero external font DNS waterfall).
62. **Throughput** — `writeBatch` Firestore seeding and static CDN asset delivery.
63. **P99 Latency** — Monitored via Cloudflare Workers Observability traces and Chrome DevTools Lighthouse audits.
64. **Tail Latency** — Guarded by `8.5s` Gemini timeout, `4s` JWKS timeout, and `1h` in-memory JWKS key caching.
65. **Cold Starts** — Zero-dependency Web Standard `ai-gateway` Worker (tiny bundle, instant V8 isolate startup).
66. **Serverless Limits** — Respects Spark Plan read/write caps (static seed fallback avoids unnecessary reads on first paint).

## 8. DevOps & Deployment (67–79)
67. **CI/CD** — Implemented (`.github/workflows/deploy.yml` running `npm ci`, `lint`, `typecheck`, `test`, `npm audit`, `build`, and Firebase Hosting deploy).
68. **Docker** — N/A (static Firebase Hosting + Cloudflare Workers deployment targets; no container daemon needed).
69. **Kubernetes** — N/A (Tier 3 container orchestration).
70. **Feature Flags** — Implemented via env toggles (`NEXT_PUBLIC_AI_GATEWAY_URL`, `ALLOW_LOCALHOST_CORS`, consent-gated `measurementId`).
71. **Blue-Green Deployment** — Atomic Firebase Hosting versioned releases (`firebase hosting:channel` preview + live swap).
72. **Canary Releases** — Supported via Firebase Hosting preview channels (`action-hosting-deploy`).
73. **Rolling Deployments** — Atomic CDN pointer switch on Firebase Hosting & Cloudflare Worker versions.
74. **Rollbacks** — 1-click rollback in Firebase Hosting Console / `firebase hosting:clone` and Cloudflare Worker version rollback (`docs/RUNBOOK.md`).
75. **Infrastructure as Code** — Declarative `firebase.json`, `firestore.rules`, `firestore.indexes.json`, and `ai-gateway/wrangler.jsonc`.
76. **Terraform** — N/A (managed cleanly via `firebase.json` + `wrangler.jsonc`).
77. **Helm Charts** — N/A (no Kubernetes cluster).
78. **Build Caching** — GitHub Actions `cache: npm` and lockfile-pinned `npm ci`.
79. **Dependency Hell** — Committed `package-lock.json` (`npm ci`) + `npm audit` check.

## 9. Observability & Reliability (80–88)
80. **Monitoring** — Enabled in `ai-gateway/wrangler.jsonc` (`observability.enabled: true`, invocation logs & traces) + consent-gated Firebase Analytics.
81. **Logging** — Structured JSON logs in `ai-gateway/src/core.ts` (`level`, `event`, `requestId`, `durationMs`, zero PII/secrets).
82. **Distributed Tracing** — `X-Request-Id` correlation header propagated on every Worker response + Cloudflare Workers `traces.enabled: true`.
83. **Metrics** — Cloudflare Worker invocation/error/latency metrics + Lighthouse Core Web Vitals.
84. **Alerts** — Documented burn-rate & error thresholds in `docs/RUNBOOK.md`.
85. **SLOs** — Defined (`>= 99.9%` static site availability; `>= 99.5%` AI Gateway non-5xx rate with deterministic fallback; LCP `< 2.5s`).
86. **SLIs** — Exact ratio formulas documented in `docs/RUNBOOK.md`.
87. **Error Budgets** — Tracked monthly in `docs/RUNBOOK.md` to gate experimental feature launches.
88. **Observability** — Correlated `requestId` logs + `/healthz` + `/readyz` + `ToastProvider` + `NetworkStatusBanner`.

## 10. Security (89–101)
89. **Secrets Management** — `GEMINI_API_KEY` stored exclusively in Cloudflare Worker Secrets; zero private keys in client/repo/Git history.
90. **IAM** — Least-privilege Firebase service account in GitHub Secrets + strict allowlisted admin emails.
91. **OAuth** — Firebase Google Sign-In (`signInWithPopup` + verified `email_verified` ID tokens).
92. **JWT Rotation** — Firebase RS256 ID tokens verified dynamically against Google JWKS (`kid` lookup + 1h key cache).
93. **TLS** — Enforced HTTPS + `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
94. **Encryption at Rest** — Google Cloud Firestore & Cloudflare Secrets default AES-256 encryption at rest.
95. **Encryption in Transit** — Strict HTTPS/TLS 1.2+ across client -> edge -> Firestore/Gemini.
96. **WAF** — Cloudflare Edge WAF ahead of `ai-gateway` + Firebase Hosting edge mitigation.
97. **DDoS Protection** — Cloudflare + Firebase CDN edge shielding + per-IP rate limiting + `64KB` body cap.
98. **CORS** — Strict origin allowlist in `ai-gateway/src/core.ts` (`ALLOWED_ORIGINS` / `DEFAULT_ORIGINS`, zero wildcard `*`, `Vary: Origin`).
99. **CSRF** — Bearer JWT `Authorization` headers (no ambient session cookies on Worker) + `SameSite` Firebase Auth handling.
100. **SQL Injection** — NoSQL Firestore CEL `firestore.rules` + strict Zod `.strict()` schemas + `sanitizeText()` + parameterized PostgreSQL in ExamSeat.
101. **SSRF** — `urlOrPathSchema` and `isValidUrlOrPath` restrict inputs strictly to root-relative `/path` or `https?://` URLs; `sanitizeInternalRouteLink` allows internal paths only; zero arbitrary user-URL server fetching.

## 11. Infra & Ops (102–110)
102. **Disaster Recovery** — Documented RTO (`< 15 min` static rollback) & RPO (`24h` Firestore export) in `docs/RUNBOOK.md`.
103. **Backups** — Git version control for code/seeds + `/admin` JSON enquiry export + `seedCuratedFirestore` instant recovery.
104. **Multi-Region Deployment** — Global CDN edge replication via Firebase Hosting & Cloudflare Workers.
105. **Chaos Engineering** — Deterministic tests simulate upstream `503`/`429` timeouts, circuit-breaker open state, and offline fallback (`tests/ai-gateway.test.ts`).
106. **Cost Optimization** — 100% Spark Plan ($0/mo) static export, seed-first reads, bounded `maxOutputTokens`, and `gemini-3.5-flash-lite`.
107. **Semantic Versioning** — Maintained in `package.json` (`2.0.0` -> `2.1.0`) and `CHANGELOG.md`.
108. **Production Incidents** — Triage commands & `/healthz`/`/readyz` checks in `docs/RUNBOOK.md`.
109. **On-Call** — Severity matrix (`SEV1`–`SEV3`) and alert suppression rules in `docs/RUNBOOK.md`.
110. **Postmortems** — Blameless postmortem template included in `docs/RUNBOOK.md`.
