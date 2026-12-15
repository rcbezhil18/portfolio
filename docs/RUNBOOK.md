# Production Operations & Incident Runbook (`ezhil.tech`)

**Service Owner:** Ezhilarasan M (`rcbezhil18@gmail.com`)  
**Hosting:** Firebase Hosting (`ezhil-tech`) + Cloud Firestore (`nam5`/`eur3` Spark)  
**Edge AI Gateway:** Cloudflare Workers (`ezhil-tech-ai-gateway.ezhil-tech.workers.dev`)

---

## 1. SLOs, SLIs & Error Budgets

| Service | SLI | Target SLO | Monthly Error Budget |
| :--- | :--- | :--- | :--- |
| **Static Site (`ezhil.tech`)** | `http_200_responses / total_requests` | `99.9%` availability | `~43 minutes` / month |
| **Edge AI Gateway** | `(2xx + graceful_fallback) / total_requests` | `99.5%` availability; `p95 < 2500ms` | `~3.6 hours` / month |
| **Firestore Enquiry Intake** | Valid `dpdpConsent: true` writes committed | `99.9%` write success | Automatic WhatsApp fallback |

If monthly error budget burn exceeds 50% in a 7-day window, freeze UI/AI prompt changes and focus on stability/fallback verification.

---

## 2. Health & Readiness Triage Commands

```powershell
# 1. Static Hosting & SEO Surface Check
curl.exe -I https://ezhil.tech/
curl.exe -s https://ezhil.tech/robots.txt
curl.exe -s https://ezhil.tech/sitemap.xml | Select-String "<loc>"

# 2. Edge AI Gateway Liveness & Readiness Probes
curl.exe -s https://ezhil-tech-ai-gateway.ezhil-tech.workers.dev/healthz
curl.exe -s https://ezhil-tech-ai-gateway.ezhil-tech.workers.dev/readyz

# 3. Validate Firestore Rules & Build Locally
npm run lint
npm run typecheck
npm test
npm run build
```

---

## 3. Rollback & Disaster Recovery (RTO < 15 min)

1. **Firebase Hosting Rollback**:
   - Open Firebase Console -> Hosting (`ezhil-tech`) -> Release History -> **Rollback** to previous verified release, OR redeploy prior commit via `git checkout <sha>; npm ci; npm run build; firebase deploy --only hosting`.
2. **Cloudflare Worker Rollback**:
   - In `ai-gateway/`, run `npx wrangler rollback` or revert via Cloudflare Workers Dashboard -> Deployments -> Rollback.
3. **Cloud Firestore Recovery**:
   - Static `CURATED_*` seed (`src/data/curated-v1-seed.ts`) renders public portfolio pages seamlessly even if Firestore is empty/unreachable.
   - Sign into `/admin` and click **Seed Curated Firestore** to restore all baseline collections (`bio`, `projects`, `skills`, `education`, `certificates`, `gallery`, `blogs`) atomically via `writeBatch`.
   - Export enquiries regularly via `/admin` -> **Export JSON**.

---

## 4. On-Call Severity Matrix

- **SEV1 (Site Down / Security Breach / Secret Exposure):** `ezhil.tech` returns `5xx` or broken `404` on `/`, or leaked secret detected. Action: Immediate rollback + secret rotation (`GEMINI_API_KEY` in Cloudflare, Firebase keys if restricted).
- **SEV2 (AI Gateway Degraded / Circuit Open):** `/readyz` returns `503` or `CIRCUIT_OPEN`. Visitors gracefully receive deterministic local answers via `chatbot.ts` / `buildLocalJdMatch`. Action: Check Cloudflare logs by `X-Request-Id` and Gemini quota.
- **SEV3 (SEO / Non-blocking UI Defect):** Non-critical styling or sitemap staleness. Fix in next planned release.

---

## 5. Blameless Postmortem Template

```markdown
## Incident Summary
- **Date / Duration:** YYYY-MM-DD (UTC)
- **Severity:** SEV1 | SEV2 | SEV3
- **Customer Impact:** What users/crawlers observed and % affected.
- **Detection:** How was it discovered (probe, GSC, Sentry/logs, user report)?

## Timeline (UTC)
- HH:MM — Trigger event / deploy SHA
- HH:MM — Alert / failure observed (`requestId: ...`)
- HH:MM — Mitigation / rollback completed
- HH:MM — Full recovery verified

## Root Cause & Trigger
- Direct technical cause and underlying systemic gap.

## Action Items
| Action | Owner | Target Date | Status |
| :--- | :--- | :--- | :--- |
| Add regression test / monitor | Ezhilarasan M | YYYY-MM-DD | Open |
```
