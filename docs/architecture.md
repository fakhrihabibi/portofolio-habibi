# Architecture Specification — portofolio-habibi

Canonical specification for the approved static architecture, directory layout, dependency boundaries, data flow, and performance targets.

## 1. Approved Stack
- **Framework:** Astro SSG (`output: "static"`)
- **Language:** TypeScript (`strict` mode)
- **Styling:** Tailwind CSS v4 (Vite plugin) + modular native CSS layers (`tokens`, `base`, `layout`, `components`, `motion`)
- **Fonts:** Self-hosted WOFF2 via `@fontsource/syne@6.0.0` and `@fontsource/plus-jakarta-sans@6.0.0` (latin subsets only; zero external font CDN calls)
- **Content Layer:** Astro Content Collections (Markdown) + JSON canonical data validated with shared Zod schemas
- **Interactivity:** Native TypeScript modules bundled as a minimal ES module (`~2.4 KB`) with full no-JS fallback and `prefers-reduced-motion` support
- **Code Quality & Testing:** ESLint, Prettier, `astro check`, `tsc --noEmit`, Playwright E2E
- **Hosting & Package Manager:** Vercel static hosting (deferred to Phase 12), `npm` exclusively (PowerShell 5.1 compatible)

## 2. Deferred Technologies
Explicitly **prohibited** without owner approval: React, GSAP, Three.js, MDX, Supabase, Resend, databases, authentication, admin dashboards, and unapproved npm packages.

## 3. Production Directory Structure
```text
src/
├── assets/               # Verified production images (optimized to WebP by Astro)
│   ├── profile/          # Clean 4:5 portrait crop (EXIF stripped)
│   └── projects/         # Audited SIPINTAR (5) and PANJIR (2) screenshots
├── components/           # Cohesive, reusable static Astro UI components
│   ├── CertificationsSection.astro
│   ├── FocusAreasGrid.astro
│   ├── GroupedTimeline.astro
│   ├── HeroSection.astro
│   ├── ProjectShowcaseList.astro
│   ├── RecordRow.astro
│   ├── SiteFooter.astro
│   └── SiteHeader.astro
├── content/projects/     # Canonical Markdown case studies (sipintar.md, panjir.md)
├── data/                 # Canonical JSON records (profile, education, experience, organizations, skills, certifications)
├── layouts/              # BaseLayout.astro (HTML shell, font imports, metadata, client UI entry)
├── lib/
│   ├── assets.ts         # Centralized typed asset mappings & RESUME_PDF_PATH
│   └── portfolio.ts      # Centralized Zod validation, published-only selectors & date formatting
├── pages/                # 5 static routes: /, /about, /projects, /projects/[slug] (sipintar, panjir)
├── schemas/portfolio.ts  # Shared Zod schemas (safe HTTPS URLs, dates, publicationStatus)
├── scripts/              # Focused native TypeScript client modules (no circular imports)
│   ├── navigation.ts     # Mobile menu toggle & Escape focus return
│   ├── portfolio-ui.ts   # Thin entry orchestrator (sets html.js-enabled last)
│   ├── reveal.ts         # Active nav section highlight, chapter rail & scroll reveals
│   └── theme.ts          # Light/Dark toggle with guarded localStorage persistence
└── styles/               # Modular CSS layers imported via global.css
    ├── global.css        # Layer entry (@import tailwindcss + 5 layers)
    ├── tokens.css        # Light/Dark CSS custom properties
    ├── base.css          # Document defaults, typography, links, focus, .wrap
    ├── layout.css        # Header, nav, theme switch, footer, section & story grids
    ├── components.css    # Hero, curtains, media frames, records, case-study prose
    └── motion.css        # Keyframes, scroll reveal states & prefers-reduced-motion overrides
public/
├── resume/               # Sanitized recruiter resume PDF
└── robots.txt
```

## 4. Dependency Boundaries & Data Flow
1. **Unidirectional Data Flow:** `src/data/*.json` & `src/content/projects/*.md` → `src/schemas/portfolio.ts` (Zod validation) → `src/lib/portfolio.ts` (centralized `publicationStatus === "published"` filter) → `src/pages/*.astro` → `src/components/*.astro`.
2. **Centralized Media Boundary:** `src/lib/assets.ts` is the sole module importing static project/profile images from `src/assets/` and defining `RESUME_PDF_PATH`; pages and components never duplicate image imports or hardcoded asset paths.
3. **Publication Isolation:** Draft records are filtered at build time in `src/lib/portfolio.ts`; archived research files and quarantined originals (stored outside the repository) are strictly excluded from `dist/` and `public/`.
4. **Client Script Boundary:** `src/scripts/portfolio-ui.ts` is the sole client entrypoint. Leaf modules (`theme.ts`, `navigation.ts`, `reveal.ts`) never import each other or server/Astro modules.

## 5. Featured Project Scope
Strictly scoped to **two** owner-approved engineering case studies:
1. **SIPINTAR** — School Mini-Bank Management System (Capstone Project, Deployed)
2. **PANJIR** — Flood-Related Geographic Information System (Group Project, Deployed)

Unfinished architecture diagrams remain hidden until verified owner diagrams are available.

## 6. Performance Budgets (Acceptance Targets)
> **Note:** These are **acceptance targets**, not measured Lighthouse results (scheduled for Phase 09).

| Metric | Target |
| :--- | :--- |
| Initial homepage JavaScript | Maximum `50 KB` gzip |
| Initial homepage transfer | Maximum `500 KB` |
| Largest Contentful Paint (LCP) | Maximum `2.5 s` |
| Cumulative Layout Shift (CLS) | Maximum `0.1` |
| Interaction to Next Paint (INP, field) | Maximum `200 ms` |
| Lighthouse Score | `95` or higher |

## 7. Verification Strategy
- **Static Gates:** `npm run format:check`, `npm run lint`, `npm run check`, `npx tsc --noEmit`, `npm run build`.
- **Browser & E2E Checks:** Playwright 60-cell production responsive matrix (5 routes × 6 viewports × 2 themes), keyboard/`inert` sync, theme persistence, reduced-motion, no-JS fallback, and prototype regression suite.
- **Limitation:** Playwright E2E testing alone does not establish WCAG 2.2 AA compliance; manual accessibility verification is scheduled for Phase 10.
