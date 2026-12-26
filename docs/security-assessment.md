# Security Assessment Report — Phases 14B, 14C & 14D

- **Date:** 2026-12-26
- **Scope:** Static analysis (SAST / supply chain / secret scan / metadata), isolated localhost DAST (`127.0.0.1:4328`), and Vercel/GitHub infrastructure resilience assessment.
- **Safety Boundary:** Zero active scanning or attack traffic against live production, SIPINTAR, PANJIR, or third-party infrastructure.

---

## 1. Phase 14B — Static Security Assessment

| Check | Tool / Method | Result |
| :--- | :--- | :--- |
| Unsafe DOM sinks (`innerHTML`, `eval`, etc.) | Static scan across `src/scripts/*.ts` | **PASS** (`0` sinks) |
| Lightbox URL validation | `isSafeGeneratedAssetUrl()` (`new URL`, same-origin `/_astro/`) | **PASS** |
| Dependency vulnerabilities | `npm audit --json` & `--omit=dev --json` | **PASS** (`0` vulns across `428` packages) |
| Skill integrity | `npm run verify:skills` | **PASS** (`7/7` SHA-256 `SKILL_MATCH`) |
| GitHub Actions hardening | `.github/workflows/ci.yml` | **PASS** (`permissions: contents: read`, full 40-char SHA pins, `npm ci`) |
| Git history & workspace secret scan | Read-only regex scan over `git log -p --all` + working tree | **PASS** (`0` secret hits) |
| Public asset metadata & redaction | `sharp` metadata audit (`9` source + `58` `dist/_astro/*.webp`) | **PASS** (`0` EXIF/XMP/IPTC leaks; badge, 7 name tags, QR & `bit.ly` permanently redacted) |

- **Phase 14J Extended Tool Coverage (Isolated External Installs):**
  - **Gitleaks `v8.30.1`** (`MIT`, SHA-256 verified): `0` leaks across full Git history (`8` commits scanned) and active repository (`src/`, `public/`, `scripts/`, `tests/`, `docs/`, `.github/`); `29` flagged items were verified **false positives** inside `.gitignore`d `.skill-audit-tmp/` test fixtures.
  - **OSV-Scanner `v2.8.1`** (`Apache-2.0`, SHA-256 verified): `528` packages scanned in `package-lock.json` → **`0` vulnerabilities** (corroborates `npm audit` = `0`).
  - **ExifTool `v13.71`** (`Artistic/GPL`, SHA-256 verified): `81` files scanned recursively across `src/assets/` and `dist/_astro/` → **`0` EXIF/GPS/XMP/IPTC tags**; `public/resume/Fakhri_Muhammad_Habibi_Resume.pdf` metadata clean (`Title`, `Creator: Chromium`, `Producer: Skia/PDF m161`, zero personal path/email/author leakage).
  - **Blocked on Current Host (Recorded as Limitations):** **OWASP ZAP `v2.17.1`** requires Java 17+ or Docker (host has Java `1.8.0_51`, no Docker); **Semgrep** has no native Windows support without modifying WSL/Docker. Localhost DAST (Phase 14C) and ESLint/TypeScript/manual SAST remain active controls.

---

## 2. Phase 14C — Localhost DAST (`127.0.0.1:4328` with `vercel.json` Headers)

- **Path Traversal & Hidden Files:** `/../package.json`, `/..%2fpackage.json`, `/.env`, `/.git/HEAD`, `/AGENTS.md`, `/docs/security-policy.md` → all returned **`404`**.
- **Malformed Input / Reflected XSS Probes:** `/?q=<script>alert(1)</script>` and `/projects/sipintar?x="'><img src=x onerror=alert(1)>` → `200`, **`reflectedPayload: false`**.
- **CORS:** `Access-Control-Allow-Origin: null`, `Access-Control-Allow-Credentials: null` (restrictive same-origin default).
- **Clickjacking & CSP:** `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `style-src-attr 'none'`, `object-src 'none'`, `verify:csp` (`5/5` HTML files, `2` exact SHA-256 hashes), `csp-headers.spec.ts` `0` violations.
- **External Links & Storage Resilience:** `100%` of `target="_blank"` links include `rel="noopener noreferrer"`; blocked `localStorage` (`SecurityError`) throws `0` uncaught errors.

---

## 3. Phase 14D — Infrastructure, Observability & DDoS Resilience

- **Verified Live Controls (`https://portofolio-habibi23.vercel.app`):** HTTP→HTTPS `308`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, Vercel Edge CDN, Node.js `22.x` build runtime, GitHub Actions CI `success` (`run 51971440766` on `ae7f09a`).
- **Analytics & Observability Recommendation (Phase 13E):** Keep **zero third-party analytics** by default to preserve `0` external requests and strict `'self'` CSP. If owner later enables Vercel Web Analytics / Speed Insights on Hobby plan, note it adds external script endpoints requiring CSP updates and is subject to Hobby monthly event quotas.
- **Rollback & DR:** Instant deployment rollback via Vercel Deployments history + Git tag/commit revert; external backups of `package*.json`, `prototype/`, and `3` draft certifications preserved outside the repository.
