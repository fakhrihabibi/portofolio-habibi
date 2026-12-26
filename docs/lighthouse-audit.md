# Formal Lighthouse Audit Report — Phase 12B

- **Date:** 2026-12-26
- **Lighthouse Version:** `13.9.1` (isolated external tool, `Apache-2.0`, `0` npm audit vulnerabilities)
- **Browser:** `HeadlessChrome/159.0.0.0` (Windows 10)
- **Runtime:** Node.js `v24.15.0`
- **Methodology:** Built production `dist/` served via local HTTP server (`tests/csp-server.mjs`) with enforced `vercel.json` CSP and security headers; `3` consecutive runs per route × device profile (`30` total runs). Throttling: default Lighthouse simulated mobile (4G / 4× CPU slowdown) and `--preset=desktop`.
- **Raw Reports:** Saved outside the public repository in the external scratch directory.

---

## 1. Median Scores & Lab Metrics (30 Runs)

| Route | Profile | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT | Speed Index |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | Mobile | **99** | **100** | **100** | 92 | `907 ms` | `1,357 ms` | `0.0150` | `149 ms` | `907 ms` |
| `/` | Desktop | **100** | **100** | **100** | 92 | `273 ms` | `419 ms` | `0.0519` | `0 ms` | `273 ms` |
| `/about` | Mobile | **100** | **100** | **100** | 92 | `905 ms` | `905 ms` | `0.0100` | `30 ms` | `905 ms` |
| `/about` | Desktop | **100** | **100** | **100** | 92 | `251 ms` | `251 ms` | `0.0329` | `0 ms` | `251 ms` |
| `/projects` | Mobile | **100** | **100** | **100** | 92 | `905 ms` | `1,130 ms` | `0.0007` | `0 ms` | `905 ms` |
| `/projects` | Desktop | **100** | **100** | **100** | 92 | `248 ms` | `368 ms` | `0.0275` | `0 ms` | `248 ms` |
| `/projects/sipintar` | Mobile | **100** | **100** | **100** | 92 | `908 ms` | `1,358 ms` | `0.0013` | `0 ms` | `908 ms` |
| `/projects/sipintar` | Desktop | **100** | **100** | **100** | 92 | `252 ms` | `312 ms` | `0.0128` | `0 ms` | `252 ms` |
| `/projects/panjir` | Mobile | **100** | **100** | **100** | 92 | `907 ms` | `1,732 ms` | `0.0013` | `0 ms` | `907 ms` |
| `/projects/panjir` | Desktop | **100** | **100** | **100** | 92 | `249 ms` | `389 ms` | `0.0128` | `0 ms` | `249 ms` |

---

## 2. Target & Budget Evaluation

- **Performance (`95+` target):** **PASS** (`99–100` across all 10 route/device combinations).
- **Accessibility (`95+` target):** **PASS** (`100` across all 10 combinations).
- **Best Practices (`95+` target):** **PASS** (`100` across all 10 combinations).
- **SEO (`95+` target):** `92` across all 10 combinations. **Root Cause:** `canonical` audit failed solely because `Astro.site` is intentionally unset until the Vercel subdomain (`portofolio-habibi.vercel.app` candidate) is confirmed by the owner. Setting `site` in `astro.config.mjs` after domain confirmation resolves this to `100` without design or layout changes.
- **Core Web Vitals (Lab vs. Field):** All lab `LCP <= 1,732 ms` (`<= 2.5 s` target) and `CLS <= 0.0519` (`<= 0.1` target). Lab `TBT` (`0–149 ms`) is **not** field INP; real-user Core Web Vitals require production traffic.

---

## 3. Notable Non-Blocking / Diagnostic Audits

- `canonical`: Relative canonical URL (`/`, `/about`, etc.) pending `Astro.site` confirmation.
- `label-content-name-mismatch`: Flagged on `<a class="brand" href="/" aria-label="Fakhri Muhammad Habibi — Home">FH.</a>`; intentional brand monogram expansion for screen readers (preserved under Design Freeze).
- `cache-insight` (`202 KiB` on local loopback): Expected because `tests/csp-server.mjs` omits CDN `Cache-Control` headers; Vercel production serves `/_astro/*` with immutable caching.
