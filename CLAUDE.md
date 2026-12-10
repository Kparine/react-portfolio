# CLAUDE.md

Personal portfolio for Kevin Parine — live at https://www.kevinparine.com/ (hosted on Netlify).
Repo: `git@github.com:Kparine/react-portfolio.git`, default branch `main`.

## Status

The redesign (from the Portfolio Refresh Handoff) is the live site, switched on 2026-12-02:

- **Current site:** `/` (Work), `/about`, `/resume` and `/work/<slug>`, indexable.
- **2022 site:** kept online as-is at `/legacy` (`app/routes/legacy.tsx`, `noindex`). Keep it; don't
  delete the legacy components or their dependencies.
- `/v2` (the old preview route) 301s to `/`, and `/2022` (its first URL) 301s to `/legacy`, via
  `public/_redirects`.

## Current site

React 19 + **React Router 8 framework mode** + **TypeScript**, built with Vite 8. `ssr: false` with
`prerender`: every route is rendered to static HTML at build time and hydrated in the browser — no server
runtime. Node 26 LTS (`.nvmrc`; React Router needs >= 22.22).

```
react-router.config.ts   ssr:false, prerender list (case-study URLs come from app/ui/content.ts)
vite.config.ts           React Router plugin
vitest.config.ts         Tests run without the React Router plugin (jsdom)
netlify.toml             Build command, publish dir build/client, NODE_VERSION (overrides the dashboard)
app/root.tsx             <html> Layout, ErrorBoundary
app/routes.ts            Route table: / (home), /legacy, /about, /resume, /work/:slug
app/routes/home.tsx      "/" — the Work page
app/routes/legacy.tsx    "/legacy" — the 2022 site, kept online (noindex)
app/ui/                  Current site: Shell (header/nav/footer), WorkPage, CaseStudyPage, AboutPage, ResumePage
app/ui/content.ts        All site copy: case studies, résumé, contact. Confirmed facts only, no placeholders
app/ui/v2.css            Site styles, all scoped under .v2 (coexists with the 2022 site's global CSS)
app/ui/art/               Case-study artwork as inline SVG components + art.css (hover, motion)
app/components/*.tsx     2022 site sections (LegacyHome, legacyHead). Footer holds "Image by Paris Gore (@parisgore)"
app/app.scss             2022 site styles (Sass, ID selectors) + Bootstrap 5 CSS, loaded only by LegacyHome
scripts/csp-headers.ts   Post-build: hashes each page's inline scripts into a per-page CSP in _headers
public/_headers          Base security headers; CSP rules are appended at build time
public/_redirects        /v2 → / and /2022 → /legacy (301)
```

The Work page's project selector is a CSS-only radio group, so it works without JavaScript and
hydrates without state: the checked project expands (sibling selector) to show its summary and a
"Read the case study" button, and its artwork (`:has(:checked)`) links to the case study too. Each
project is titled by its name (`title`) with a short `tagline` under it. The artwork is inline SVG
(`app/ui/art/`), animated and hoverable with CSS only; `prefers-reduced-motion` stops the motion.

The About portrait (`app/ui/img/portrait.jpg`, 800×1200) is credited "Photo by Skye Schillhammer (@skyeride)",
linked to https://www.instagram.com/skyeride/; keep it. The 2022 site at `/legacy` keeps its own "Image by Paris Gore (@parisgore)" credit. Link previews use `public/og-image.jpg`
(1200×630 headshot) via `og:image` in `app/ui/meta.ts`.

TypeScript is strict (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`); ESLint uses
`typescript-eslint` strictTypeChecked. TypeScript is pinned to 6.0.x because typescript-eslint doesn't
support TS 7 yet. Keep all other React-related packages on their latest versions.

### Commands

```bash
npm install
npm run dev        # dev server (React Router)
npm run typecheck  # route typegen + tsc
npm run lint       # ESLint (type-aware)
npm test           # Vitest
npm run build      # pre-render → build/client, then CSP hashing
npm run preview    # serve build/client
```

**CSP:** pre-rendered pages contain inline scripts (router context, hydration). Never add
`'unsafe-inline'` to script-src — `scripts/csp-headers.ts` pins them by hash. To verify a deploy, confirm the
page hydrates with no CSP violations in the console.

If npm fails with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`, Homebrew's OpenSSL lost its CA link:
`brew postinstall ca-certificates openssl@4`.

### Deployment

Netlify site `festive-hopper-1a00f9` (id `d7317c89-15ef-4c37-92fb-dc38fd0865c9`) serves www.kevinparine.com;
the apex domain 301s to www. The site is linked to GitHub via the Netlify GitHub App.

- **Automatic builds are stopped** (since 2026-12-02, to save credits). Pushing to `main` or any branch
  builds nothing; production only changes when someone runs `netlify deploy --prod` (below). Deploy
  Previews for pull requests are off too. Both are in the Netlify dashboard under Build & deploy →
  Continuous deployment; turn builds back on only if the user asks.
- Builds run locally, with Node from `.nvmrc` (26). If Netlify builds are ever turned back on: they use
  `NODE_VERSION=26` (also a Netlify env var; ignore the dashboard's Dependency management dropdown, it can't
  select it) and the settings in `netlify.toml` (publish dir `build/client`). Don't set `NODE_ENV=production`
  (it skips devDependencies, including Vite).

**Credit budget:** the Netlify team (Free plan) gets 300 credits per billing cycle, the 23rd to the 22nd
(Pacific). **Each production deploy costs about 15 credits (5%)**, whether Netlify builds it or the CLI
uploads it, and failed builds count too. Bandwidth for this site is negligible (50 MB in a cycle). If
the credits run out on the Free plan, Netlify pauses the site until the next cycle, so the site goes
offline. Usage reached 75% on 2026-12-02 after about 15 production deploys, most of them one per small
change. **Until 2026-12-23: no more than 3 production deploys, keeping 1–2 in reserve for fixes.** After
that, keep to a few deploys per cycle.

Workflow, one production deploy per finished feature:

1. **Branch:** `git switch -c <feature>` from `main`.
2. **Build and test locally:** after each change, run `npm run typecheck && npm run lint && npm test`. Look
   at it with `npm run dev`, or `npm run build && npm run preview` to see exactly what will be deployed.
   Local runs are free.
3. **Commit to the branch** as often as needed, and push it (`git push -u origin <feature>`) as a backup.
   Pushes don't deploy.
4. **Finalize:** when the feature is done, run the full check (`npm run build && npm test && npm run lint`) and
   look at the production build with `npm run preview`.
5. **Merge:** `git switch main && git merge --ff-only <feature> && git push`, then delete the branch.
   This alone doesn't deploy.
6. **Deploy only when the user approves it**, from a clean `main` that matches `origin/main`:

```bash
npm run build && npm test
netlify deploy --prod --dir=build/client --message "$(git log --oneline -1)"
```

   Then check the live site (pages load, hydrate, no CSP errors in the console). Tell the user how many
   deploys this cycle has used.

- "Commit, push and deploy" means: commit to the feature branch and push the branch. Merge and deploy only
  when the user says the feature is finished or asks to go live, and mention that the deploy costs credits.
- Batch small fixes into the next deploy instead of deploying them on their own.
- Don't open pull requests or make Netlify CLI previews (`netlify deploy --alias`) unless the user asks.

Rollback: Netlify dashboard → Deploys → publish an earlier deploy (that restores an existing deploy instead
of building a new one). Build logs: `netlify logs -d <deploy-id> -s deploy`.

## Refresh plan (from the handoff)

**Goal:** an artwork-led portfolio for a senior software engineering job search. The homepage should show product judgment and engineering craft through selected work.

**Visual direction (approved):** deep blue-black canvas, restrained sans-serif type, generous negative space, cyan active state.
Compact header. The forest portrait moves to About. Each selected project gets one immersive visual made for that project.
The mockup is a composition reference, not a pixel spec.

**Primary path:** Work → select a project → open its case study. About and Résumé live in the shared nav.

**Pages**
- **Work (home):** defaults to the strongest recent case study. Selecting a project updates its visual, short description, and case-study link together, with brief transitions.
  ECHO's route-trace artwork connects to its trip check-in feature. The second entry (engineering systems) is a placeholder.
  On mobile, the selector goes above the visual and the case-study link stays close to the description.
- **Case studies:** one URL each. Cover the problem, Kevin's role/scope, one decision and its tradeoff, what shipped, and what changed.
  Support claims with approved screenshots, diagrams, or outcomes.
- **About:** alpine-ridge portrait + first-person bio connecting geology/fieldwork to engineering, plus a contact link.
- **Résumé:** recent roles first, then education, with a prominent PDF download. Each role lists scope, contributions, outcomes, and a case-study link where available.

**Recommended stack (handoff; superseded by Vite + React 19):** Astro, static routes, case studies as structured Markdown (content collections).
Use a single styling pipeline and load interactive artwork only where it helps the story, with optimized still images as the default fallback.

**Build sequence**
1. Gather the current résumé, target roles, and two project candidates (one customer-facing, one engineering systems). Confirm publication rights.
2. Prototype Work with one real case study, one visual, and the full selection interaction. Review on desktop and mobile before making the second visual.
3. Build About, Résumé, and the second case study. Verify project links; fix or drop the broken Teacher's Pet demo.
4. Confirm a Netlify preview, then release to production.

**Acceptance checks**
- Projects can be selected by keyboard, click, and tap, with visible focus and a clear active state.
- `prefers-reduced-motion` gets a still image or an instant transition.
- Project summaries, case-study links, contact, and résumé work **without JavaScript**.
- No horizontal scroll on mobile.
- Direct case-study URLs, the PDF, and outbound links all resolve.
- Check heading structure, contrast, image alt text, page metadata, and social preview (OG) tags.
- Preview performance is compared against the existing site. Primary artwork is responsive; secondary effects are deferred.

**Pending inputs:** case-study content, updated résumé/career details, Netlify deploy settings.
Don't invent career facts, metrics, or outcomes. Use clearly marked placeholders and ask.

## Working conventions

- Work on a feature branch and test locally. Merge to `main` once per finished feature, and deploy to
  production only when the user approves it: every deploy uses Netlify credits (see Deployment).
- Keep unreleased UI behind a flag or an unlinked, `noindex` route so everything can merge to `main`.
