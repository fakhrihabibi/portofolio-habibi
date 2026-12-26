# Phase 11B Cleanup & Archive Report

- **Date:** 2026-12-26
- **Scope:** Final codebase cleanup (`P2-01`, `P2-02`, `P2-03`, `P3-01`, `P3-02`), temporary file manifest, and `prototype/` archive plan.
- **Design Freeze:** Preserved (zero visual or architectural layer changes).

---

## 1. Findings Resolved

| ID | Change Applied | Verification |
| :--- | :--- | :--- |
| **P2-01** | Backed up `package.json` & `package-lock.json` outside repo (`scratch/backups/phase11b/`); removed unused `@lucide/astro@1.96.0` (`npm uninstall @lucide/astro --ignore-scripts`), preserving `overrides`. | `429 â†’ 428` packages, `0` npm audit vulnerabilities, `npm ci --ignore-scripts` clean repro passed. |
| **P2-02** | Updated `src/scripts/theme.ts` to primary key `"portfolio-theme"` with fallback read from legacy `"proto-theme"` inside `try/catch`; updated CSP hash in `vercel.json` to `'sha256-ejU4G4WUF55nZyvQ0JPd6cK4aV3yYg8EVElgRRnJ9Tw='`. | `verify:csp` passed, `csp-headers.spec.ts` passed (`0` violations), Phase 11B migration test passed. |
| **P2-03** | Extracted `getCurrentYearMonthJakarta()` + `getCredentialStatus()` into `src/lib/credentials.ts` (re-exported by `src/lib/portfolio.ts`) using `Asia/Jakarta` build date (`YYYY-MM`), preserving explicit `referenceYearMonth` injection. Static status reflects build time and requires rebuild to refresh. | Tested valid, expired, expiry-month boundary, year transition (`2026-12-31T20:00Z â†’ 2027-01`), missing expiry (`recorded`), training records, and draft exclusion. |
| **P3-01** | Verified zero references to `--space-9` and removed unused `--space-9: 96px;` from `src/styles/tokens.css`. | `format:check`, `build`, `60/60` responsive matrix passed. |
| **P3-02** | Replaced `waitForTimeout(150)` in `tests/smoke.spec.ts` scroll-reset test with deterministic Playwright `toHaveAttribute` assertions. | `3/3` repeat runs (`--repeat-each=3`) passed cleanly. |

---

## 2. Metrics Comparison (Before â†’ After Phase 11B)

- **Dependencies:** `429` packages (`4` direct) â†’ **`428`** packages (`3` direct: `@fontsource/plus-jakarta-sans`, `@fontsource/syne`, `astro`); `0` vulnerabilities.
- **Inline JS Bundle (`dist/index.html`):** `2,627 B` raw â†’ **`2,654 B`** raw (`+27 B` for legacy `"proto-theme"` fallback key; still ~1.1 KB gzip, `<= 50 KB` budget).
- **Source Files Modified:** `package.json`, `package-lock.json`, `vercel.json`, `src/scripts/theme.ts`, `src/lib/portfolio.ts`, `src/styles/tokens.css`, `tests/smoke.spec.ts`; **Added:** `src/lib/credentials.ts`; **Deleted:** `@lucide/astro` dependency only (0 source files deleted).

---

## 3. Temporary File Cleanup Manifest (Outside Repository â€” Not Deleted)

| Exact Path (under `<appDataDir>/brain/<id>/`) | Size / Count | Category | Recommendation | Risk |
| :--- | :---: | :--- | :--- | :---: |
| `scripts/verify-csp-hashes.mjs`, `scripts/verify-skills-lock.mjs` (in repo) | `4.6 KB` (`2`) | Required CI/security tools | **KEEP** | Low |
| `tests/csp-server.mjs`, `tests/proto-server.mjs` (in repo) | `2.7 KB` (`2`) | Active Playwright test servers | **KEEP** | Low |
| `scratch/backups/` | `553 KB` (`4`) | Pre-Phase 09.4 & 11B manifest backups | **KEEP** *(rollback safety)* | Low |
| `scratch/phase10/audit-phase10.mjs`, `scratch/phase11a/audit-repo.mjs` | `~12 KB` | Reproducible audit tooling | **ARCHIVE / KEEP** | Low |
| `scratch/override-exp/`, `scratch/ci-repro/`, `scratch/ci-repro-11b/` | `~600 MB` (`node_modules` copies) | Disposable npm repro sandboxes | **DELETE CANDIDATE** *(pending owner OK)* | Low |
| `scratch/capture_*.mjs`, `scratch/sec/*.mjs` | `~35 KB` | Historical phase capture/audit helpers | **DISPOSABLE / ARCHIVE** *(pending owner OK)* | Low |

---

## 4. `prototype/` Archive Plan (33 Files, `1,715,738 B` â€” Preserved Until Owner Approval)

- **Proposed Destination Outside Repository:** `<external-archive>/prototype-final/`
- **Full 33-File SHA-256 Manifest:** Recorded in `scratch/phase11b/manifests.json` (`33` files, `1,715,738 B` total across `prototype/index.html`, `v2-a/b/c.html`, `moodboards/concept-a/b/c.html`, `v2/`, and `assets/`).
- **Impact on Playwright Config (`playwright.config.ts`) & Tests:** If `prototype/` is archived out of the repository, remove `tests/proto-server.mjs`, `tests/prototype-regression.spec.ts`, and the port `4327` `webServer` entry from `playwright.config.ts`.
- **Restoration Instructions:** Copy `<external-archive>/prototype-final/*` back to `prototype/`, verify all 33 SHA-256 digests against `manifests.json`, and restore the `4327` `webServer` entry.
- **Current Status:** `prototype/` and its `36/36` regression suite remain **unchanged** until explicit owner approval.
