# Design and motion guide

The curtain opens the show and is used nowhere else. After that every part has its own movement:

| Part | Movement | File |
| --- | --- | --- |
| Opening | Pearl curtain | `components/ui/Preloader.tsx` |
| Page change | Two curved sheets rise with the page name | `components/motion/RouteStage.tsx`, `.wave` in `cloth.css`, names in `lib/motion/route-names.ts` |
| Navigation bar | Rides above the wave: the brass line stretches to the new link, labels roll, and on phones the page name rolls in | `NavMark` in `components/layout/SiteHeader.tsx`, `lib/motion/bar.ts` |
| Home projects | A stack of cards; each screen swings in from its own side (`WAYS`) | `components/views/ProjectScene.tsx` |
| Home statement | Lights up word by word | `components/motion/Fill.tsx` |
| Tools | Two lines slide past each other with the scroll | `components/motion/TechRun.tsx` |
| Work pictures | Open from a small window | `Shot look="window"` |
| Gallery, certificates, proofs | Uncover in steps | `Shot look="stairs"` |
| Skills | A board of wires between skills and the work that proves them | `components/views/SkillMap.tsx`, links in `data/skill-proof.ts` |
| Education | A road drawn by the scroll, as far as today | `components/views/EducationClient.tsx`, stops in `data/milestones.ts` |
| Menu | Five columns in the stage light colour | `components/layout/SiteMenu.tsx` |
| Footer | A curve that flattens, then the name letter by letter | `components/layout/Footer.tsx` |
| Theme | A coder types the change | `lib/motion/coder-scene.ts` |

## Where things live

| What | File |
| --- | --- |
| Colours, fonts, light theme, reduced motion | `src/app/globals.css` |
| Buttons, links, fields, reveals, cursor | `src/styles/kit.css` |
| Page layouts | `src/styles/views.css` |
| Curtain look: folds, pearl colour, sash, light | `src/lib/motion/curtain-cloth.ts` |
| Curtain movement and timing | `src/lib/motion/curtain.ts` (`TOTAL`, `TIED`, `opening`) |
| Closed curtain shown while loading | `public/stage/pearl-l.webp` and `pearl-s.webp`, placed by `src/styles/cloth.css` |
| Stage light colours | `src/styles/cloth.css` (`data-light`), order in `src/lib/motion/light.ts` |
| Theme change: typed lines, sky, timing | `src/lib/motion/coder-scene.ts` (`SCRIPT`, `DEPLOY`, `SWAP`, `LEAVE`, `END`); the coder is in `coder-figure.ts` (`TONE`) |
| Project colours, short names, design notes | `src/data/project-visuals.ts` |
| Which work proves which skill | `src/data/skill-proof.ts` |

## Building blocks

- `<Rise text="..." />`: heading whose lines rise from behind a cut edge.
- `<Reveal>`: short rise and fade for text and lists. `delay={60}` staggers items.
- `<Shot />`: picture that opens as it comes into view. Give it `shotId` and its link `data-morph` with the same id, and the picture travels to the next page.
- `<Btn label="..." tone="brass" />`: every button. Use brass once per screen.
- `data-cursor="View"`: the word shown in the cursor over an element.

## Rules

1. Animate `transform`, `opacity` and `clip-path` only.
2. Text must be in the HTML. Hidden start states are scoped to `html.motion`, so the page reads without JavaScript and with reduced motion.
3. Nothing under 12 px. Project fields must keep ivory text at 7:1 or better; a test checks this.
4. Blur belongs to the header only.
5. Never clip the observed element away completely: a browser reports it as not on screen and it would never appear. Clip a box inside it, as `stairs` does.

## Words

- Every fact must be on the resume, on a certificate, or visible on the live site. `tests/honest.test.ts` checks some of this.
- Use short, plain sentences. Say what it does for the person using it, then how it works.
- When the resume changes, replace `public/Ezhilarasan_M_Resume_General.pdf`, then update `src/data/general-resume.ts`.
- When words or pictures change, update `UPDATED` in `src/app/sitemap.ts`.

## Adding a project

1. Add it in `curated-v1-seed.ts` or the admin panel.
2. Put a 1280x800 screenshot in `public/projects` as `<id>.webp`, `<id>-720.webp` and `<id>-360.webp`.
3. Add its entry in `project-visuals.ts`. Without one it still works, in plain violet.

`DESIGN_ONLY` in the same file holds client sites that appear on the Design page without a case study.

## Adding a certificate, a milestone or a skill

- A certificate goes in `CURATED_CERTIFICATES` with the title, date and ID printed on it. Give it a WebP picture about 1100 px wide, and the issuer's own page as `verifyUrl`. Leave the ID out if the certificate has none.
- A new stop on the education road goes in `data/milestones.ts`. Use the date printed on the certificate, and a picture of that same certificate.
- A skill joins the board when its words in `STACK_WORDS` match a project's stack, or a certificate matches in `CERT_WORDS`.

## The curtain

`<Curtain />` is a still picture of the closed cloth with a canvas on top. `warm()` prepares the moving cloth once; `curtainOf(element, look)` then plays it (`play(opening, ms)`) or holds it at one point (`show(0.5)`). `look` sets the stage light on its edge.

- To change the cloth colour, edit the two `vec3` values named `base` in `curtain-cloth.ts`, then make new still pictures to match: open any page with the preloader at the closed frame and save the canvas at 1440x810 and 780x1520.
- Slow devices get a slightly softer drawing. Without a graphics chip the two halves of the picture slide apart. With reduced motion the curtain simply fades.
