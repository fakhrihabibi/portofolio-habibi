# Repository Preparation Report â€” Phase 12A

- **Date:** 2026-12-26
- **Workspace:** `<workspace-root>`
- **Target Remote:** `git@github.com:fakhrihabibi/portofolio-habibi.git` (`branch: main`)

---

## 1. Prototype Archival Summary

- **Archive Destination:** `<external-archive>/prototype-final/`
- **Pre-Archive Baseline:** `5/5` prototype regression tests passed (`18.5s`), including `36/36` responsive matrix combinations.
- **Archived Contents:**
  - `prototype/` (`33` files, `1,715,738 B`)
  - `tests/proto-server.mjs`
  - `tests/prototype-regression.spec.ts`
  - `manifests.json` (SHA-256 manifest) and `RESTORE.md` (restoration instructions + `playwright.config.ts` snippet)
- **Integrity Verification:** `33 / 33` prototype files matched recorded SHA-256 digests (`0` mismatches) before removing originals from the active repository.
- **Active Repository Config Updates:** Removed `proto-server.mjs` from `playwright.config.ts`, removed `prototype/**` from `eslint.config.mjs`, and removed `prototype/` from `.prettierignore`.

---

## 2. Scratch & Temporary Artifact Inventory (Outside Repository â€” Preserved Pending Owner Approval)

| Exact Path (under `<appDataDir>/brain/<id>/scratch/`) | Size | Purpose | Status |
| :--- | :---: | :--- | :--- |
| `backups/` (`pre-09.4/`, `phase11b/`) | `552,901 B` | Pre-override & pre-cleanup `package*.json` backups | **KEPT** (rollback safety) |
| `phase10/audit-phase10.mjs`, `phase11a/audit-repo.mjs`, `phase11b/` | `39,865 B` | Reproducible audit scripts & JSON manifests | **KEPT** |
| `research/`, `sec/`, `lighthouse-reports/` | `~6+ MB` | Design research, security outputs, & 30 raw Lighthouse reports | **KEPT OUTSIDE REPO** |
| `ci-repro/`, `ci-repro-11b/`, `override-exp/` | `906,145,825 B` | Isolated `npm ci` / override test sandboxes | **DELETED (Phase 12B)** |
| Historical root `scratch/*.mjs` (`17` scripts) | `~50 KB` | One-off phase capture/probe scripts | **DISPOSABLE / ARCHIVE** (pending owner OK) |

*Required in-repo tools preserved:* `scripts/verify-csp-hashes.mjs`, `scripts/verify-skills-lock.mjs`, `tests/csp-server.mjs`, `tests/csp-headers.spec.ts`, `tests/smoke.spec.ts`.

---

## 3. Vercel Domain & Metadata Plan

- **Proposed Hostname:** `https://portofolio-habibi.vercel.app` *(unconfirmed until Vercel project creation; not hardcoded in `astro.config.mjs`)*.
- **Existing Readiness:**
  - `src/layouts/BaseLayout.astro` already computes `canonicalUrl = Astro.site ? new URL(currentPath, Astro.site).toString() : currentPath;`.
  - `vercel.json` enforces strict CSP and security headers without domain hardcoding.
- **Post-Domain Confirmation Plan (Phase 12B/12C):**
  1. Set `site: "https://portofolio-habibi.vercel.app"` (or confirmed domain) in `astro.config.mjs`.
  2. Add `<meta property="og:url" content={canonicalUrl} />` in `BaseLayout.astro`.
  3. Generate static `sitemap.xml` (either via approved `@astrojs/sitemap` or a zero-dependency static route `src/pages/sitemap.xml.ts`).
  4. Configure preview deployments with `X-Robots-Tag: noindex` (or Vercel header rule) while keeping production `public/robots.txt` pointing to the canonical `Sitemap:` URL.

---

## 4. Lighthouse Tool Verification & Audit (Phase 12B)

- **Installed Isolated Tool:** `lighthouse@13.9.1` (`Apache-2.0`, `74` lockfile packages, `0` transitive install scripts, `0` npm audit vulnerabilities) at `<external-tools>/lighthouse-13.9.1`.
- **Integrity Verified:** `sha512-cEGMFiVFQeiSaqTgvt1zRTyqzU8hnbo6tsxBvrCW8ZxEHkieH9EuEvWrbkU/d51aYYJNcj8SfaI67/cGeF1s0A==`.
- **Audit Execution:** `30` runs completed across all `5` routes (`99–100` Perf, `100` A11y, `100` BP, `92` SEO pending `Astro.site`); see [lighthouse-audit.md](lighthouse-audit.md).
