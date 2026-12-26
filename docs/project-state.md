# Project State — portofolio-habibi

- **Current Phase:** Phase 12D.6 — Node.js Runtime Alignment (**Completed — Ready for Owner Commit & Push**)
- **Completed Phases:**
  - Phase 01–08D.1 — Foundation, Content Architecture, Modern Engineering Editorial Redesign, LinkedIn Sync, & UI/UX Remediation (**`85 / 100`**, Design Freeze active)
  - Phase 09–09.4 — Security Hardening, Audit & Final Acceptance (**Local Security: `READY`**, `0` npm audit vulnerabilities, `7/7` skill hashes, `vercel.json` CSP verified)
  - Phase 10 — Performance, SEO & Accessibility (`1,087 B` JS gzip, `190.7 KB` desktop / `137.0 KB` mobile cold transfer, `320px` reflow & `200%` text resize fixed)
  - Phase 11A–11C — Clean Architecture Audit (`91/100`), Final Cleanup (`93/100`), & Release Candidate Acceptance (**`DEVELOPMENT COMPLETE — LOCAL RELEASE CANDIDATE READY`**)
  - Phase 12A–12B — Repository Preparation & Final Pre-Deployment Validation:
    - Archived `prototype/` (`33` files, `1,715,738 B`) + prototype test helpers externally (`33/33` SHA-256 verified) and removed obsolete prototype references.
    - Archived `3` `draft` certification records externally (`SHA-256` verified); `src/data/certifications.json` now contains only `4` `published` records.
    - Deleted `scratch/ci-repro/`, `scratch/ci-repro-11b/`, `scratch/override-exp/` (`906,145,825 B` / `~864.17 MB` reclaimed); preserved `scratch/backups/`.
    - Sanitized absolute local paths across `docs/*.md`.
    - Installed isolated `lighthouse@13.9.1` (`Apache-2.0`, `0` vulns, `0` install scripts) and ran `30` formal audits across all `5` routes × mobile/desktop (`99–100` Perf, `100` A11y, `100` BP, `92` SEO prior to `Astro.site` configuration).
  - Phase 12C.1–12C.2 — GitHub Actions CI Remediation & Correction:
    - **Root Cause:** `.github/workflows/ci.yml` initially pinned an invalid commit SHA for `actions/setup-node` (`1d0ff469b7ec7b3cb9d36a3fcc984b71a4175325`).
    - **Historical Note (Corrected):** Phase 12C.1 recorded an inaccurate intermediate `setup-node` SHA (`1d0ff469b7ec7b3cb9d36a3fde0c81c44821de2a`); Phase 12C.2 corrected `actions/setup-node` to the verified commit SHA `1d0ff469b7ec7b3cb9d8673fde0c81c44821de2a` (`# v4.2.0`), while preserving `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683` (`v4.2.2`), `permissions: contents: read`, and `npm ci`.
  - Phase 12D.3–12D.5 — Final Production SEO Configuration:
    - Configured `site: "https://portofolio-habibi23.vercel.app"` in `astro.config.mjs`.
    - Updated `src/layouts/BaseLayout.astro` with `<meta property="og:url" content={canonicalUrl} />` and preview-only `<meta name="robots" content="noindex, nofollow" />` (`process.env.VERCEL_ENV === "preview"`, complementing Vercel's native `X-Robots-Tag: noindex` on preview URLs).
    - Implemented native static `src/pages/sitemap.xml.ts` using `getPublishedProjects()` (exact 5 published URLs, XML-escaped, zero new dependencies) and updated `public/robots.txt` with `Sitemap: https://portofolio-habibi23.vercel.app/sitemap.xml`.
    - Added SEO regression test in `tests/smoke.spec.ts` (`10/10` E2E tests) and re-ran local Lighthouse SEO verification across all 5 routes × mobile/desktop.
  - Phase 12D.6 — Node.js Runtime Alignment:
    - **Verified Vercel Root Cause (commit `42d7d79`):** `engines.node: ">=22.23.4"` caused Vercel to select Node.js `26.x` instead of Project Settings `22.x`.
    - **Remediation:** Updated `engines.node` in `package.json` and root `packages[""].engines.node` in `package-lock.json` to `">=22.23.4 <23"` without changing dependency versions. Compatible with `astro@7.5.3` (`>=22.23.4`) and CI `node-version: "22"`.
    - **Local Runtime Note:** Only Node.js `v24.15.0` is installed locally; all local quality gates passed on `v24.15.0`, while Node.js `22.x` execution is verified via CI/Vercel after push.
- **Exact Next Action:**
  1. Owner executes manual `git add`, `git commit`, and `git push -u origin main` to `git@github.com:fakhrihabibi/portofolio-habibi.git`.
  2. Owner verifies remote GitHub Actions CI run and the live Vercel deployment built from `fakhrihabibi/portofolio-habibi` at `https://portofolio-habibi23.vercel.app`.
