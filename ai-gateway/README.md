# ezhil.tech Edge AI Gateway

Zero-dependency TypeScript Edge proxy protecting `GEMINI_API_KEY` off the Firebase Spark static frontend (`out/`), enforcing strict CORS, sliding-window IP rate limits, and Firebase Auth ID-token verification for `/admin-copilot`.

## Option 1: Cloudflare Workers Free Tier (100,000 req/day)

```bash
cd ai-gateway
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Then configure your custom domain/URL in `.env.local` (or build environment):

```env
NEXT_PUBLIC_AI_GATEWAY_URL=https://ezhil-tech-ai-gateway.<your-subdomain>.workers.dev
```

Rebuild & redeploy Firebase Hosting:

```bash
npm run build
npx firebase deploy --only hosting --project ezhil-tech
```

> Note: Remember to rotate your Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey) if a key was shared in plain text before storing it as a Worker secret.

## Option 2: Vercel Edge Function

1. Import `rcbezhil18/portfolio` (or create a tiny companion Vercel project) with **Root Directory** set to `ai-gateway`.
2. Add `GEMINI_API_KEY` in Vercel **Environment Variables** (server-side only, not `NEXT_PUBLIC_`).
3. Deploy and set `NEXT_PUBLIC_AI_GATEWAY_URL` to your deployed `*.vercel.app` URL.

## Local Testing (`http://127.0.0.1:8787`)

Create `ai-gateway/.dev.vars` (gitignored):

```env
GEMINI_API_KEY=your_key_here
```

Run `node ai-gateway/dev-server.mjs`.
