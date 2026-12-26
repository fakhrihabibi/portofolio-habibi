# portofolio-habibi

Personal engineering portfolio of **Fakhri Muhammad Habibi**, built with Astro static site generation, strict TypeScript, Tailwind CSS v4, and a restrained Modern Engineering Editorial design system.

## Professional Focus

- **Network Infrastructure & IT Infrastructure**
- **Cybersecurity (NOC / SOC & Information Systems Security)**
- **Web Development & Information Systems**

## Featured Projects

- **SIPINTAR** — _School Mini-Bank Management System_ (Capstone Project, Full-Stack Developer). Built with Laravel 12, PostgreSQL, Tailwind CSS, Laravel Dusk, Ubuntu VPS, and Nginx, focusing on the Teller Module and role-based transaction workflows.
- **PANJIR** — _Flood-Related Geographic Information System_. Built with Laravel 12, PostgreSQL/PostGIS, Leaflet.js, and Tailwind CSS for flood-event mapping and spatial reporting.

## Technology Stack

- **Framework:** Astro (`output: "static"`)
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + modular CSS layers (`tokens`, `base`, `layout`, `components`, `motion`)
- **Typography:** Self-hosted `@fontsource/syne` and `@fontsource/plus-jakarta-sans` (WOFF2)
- **Content & Validation:** Astro Content Collections + Zod schemas (`src/schemas/portfolio.ts`)
- **Quality & Testing:** ESLint, Prettier, `astro check`, `tsc --noEmit`, Playwright

## Architecture Overview

- Unidirectional data flow from canonical JSON (`src/data/`) and Markdown collections (`src/content/`) through Zod validation and centralized publication filtering (`publicationStatus === "published"`) in `src/lib/portfolio.ts`.
- Focused, zero-dependency client TypeScript modules (`src/scripts/`) for theme persistence (`portfolio-theme` with `proto-theme` fallback), mobile navigation, scroll-triggered reveals, and active section tracking.
- Static build output (`dist/`) with build-time WebP image optimization (`src/assets/`) and deterministic SHA-256 CSP verification (`vercel.json`).

## Key Features

- Light and dark themes with `localStorage` persistence and no-JavaScript fallback
- Responsive editorial layouts tested across desktop, tablet, and mobile viewports
- Keyboard-accessible navigation, visible focus indicators, and `prefers-reduced-motion` support
- Dedicated routes: `/`, `/about`, `/projects`, `/projects/sipintar`, and `/projects/panjir`

## Project Structure

```text
src/
  assets/        # Approved portrait and project screenshots
  components/    # Reusable Astro UI sections and layout primitives
  content/       # Markdown case studies (SIPINTAR, PANJIR)
  data/          # Canonical JSON records (profile, experience, education, skills, certifications, organizations)
  layouts/       # BaseLayout with self-hosted fonts and metadata
  lib/           # Centralized selectors, asset mappings, and credential status helpers
  pages/         # Static routes (/, /about, /projects, /projects/[slug])
  schemas/       # Zod validation schemas
  scripts/       # Focused client TypeScript modules
  styles/        # Modular CSS layers
public/          # Static assets (favicon.svg, robots.txt, sanitized Resume.pdf)
scripts/         # Build verification scripts (verify-csp-hashes.mjs, verify-skills-lock.mjs)
tests/           # Playwright E2E, responsive matrix, and CSP header tests
docs/            # Architecture, design system, security, and audit documentation
```

## Prerequisites & Local Setup

- **Node.js:** `>= 22.12.0` (verified on `24.15.0`)
- **Package Manager:** `npm`

```bash
npm ci --ignore-scripts
```

## Development & Build Commands

| Command           | Purpose                                 |
| :---------------- | :-------------------------------------- |
| `npm run dev`     | Start local Astro development server    |
| `npm run build`   | Build static production site to `dist/` |
| `npm run preview` | Preview the built static site locally   |

## Quality Assurance Commands

| Command                 | Purpose                                                         |
| :---------------------- | :-------------------------------------------------------------- |
| `npm run format:check`  | Verify Prettier formatting                                      |
| `npm run lint`          | Run ESLint across project sources                               |
| `npm run check`         | Run `astro check` diagnostics                                   |
| `npx tsc --noEmit`      | Run strict TypeScript type-checking                             |
| `npm run verify:csp`    | Verify `dist/` inline script SHA-256 hashes match `vercel.json` |
| `npm run verify:skills` | Verify installed project skills against `docs/skills-lock.json` |
| `npm run test:e2e`      | Run Playwright E2E, responsive matrix, and CSP header tests     |

## Security & Accessibility Approach

- Strict Content Security Policy configured in `vercel.json` (`default-src 'self'`, `style-src-attr 'none'`, `object-src 'none'`, `frame-ancestors 'none'`, and SHA-256 hashes for inline scripts).
- Self-hosted fonts and local assets only (zero third-party font or analytics requests).
- Automated Playwright checks cover keyboard navigation, `320px` reflow, `200%` text resize, and no-JavaScript visibility; formal manual screen-reader verification remains tracked in project documentation.

## Deployment Status

- **Current Status:** Local Release Candidate Ready (Phase 12A repository preparation complete; production Vercel deployment pending owner execution).

## Links

- **GitHub:** https://github.com/fakhrihabibi
- **LinkedIn:** https://www.linkedin.com/in/fakhri-muhammad-habibi/
