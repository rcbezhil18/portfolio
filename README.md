# ezhil.tech

Portfolio of **Ezhilarasan M (Ezhil)**, full-stack developer from Sivakasi, Tamil Nadu, and Computer Science student at Ramco Institute of Technology.

**Live site: [ezhil.tech](https://ezhil.tech)** · [Projects](https://ezhil.tech/projects) · [Resume](https://ezhil.tech/resume) · [LinkedIn](https://www.linkedin.com/in/ezhilarasan--m)

Built with Next.js 16, React 19, TypeScript and Tailwind CSS, exported as static pages and served by Firebase Hosting. The curtain, the page changes and the theme scene are drawn with WebGL, CSS and the Web Animations API.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
```

## Check it and build it

```bash
npm run lint
npm run typecheck
npm test
npm run build      # writes the site to out/
```

A push to `main` runs the same checks and deploys (`.github/workflows/deploy.yml`).

## Change the words

| What | File |
| --- | --- |
| Projects, certificates, skills, education, biography | `src/data/curated-v1-seed.ts` |
| Resume page | `src/data/general-resume.ts` |
| Resume PDF | `public/Ezhilarasan_M_Resume_General.pdf` |
| Stops on the education road | `src/data/milestones.ts` |
| Questions on the home page | `src/lib/seo.ts` |

More in `docs/DESIGN.md` (design and motion) and `docs/RUNBOOK.md` (running the site).
