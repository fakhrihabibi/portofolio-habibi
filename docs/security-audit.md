# Security Audit Report — Phase 09

- **Date:** 2026-12-26
- **Scope:** Static Astro SSG portfolio (`portofolio-habibi`), `vercel.json` security headers & CSP, `npm audit`, application code, privacy/assets, and supply-chain controls.
- **Local Security Readiness:** **`READY`** *(all `SEC-DEP-01`–`SEC-DEP-05` and `SEC-SUP-02` findings closed and verified after owner authorization: `0` npm audit vulnerabilities, `7/7` skill integrity matches, `0` CSP violations, `12/12` E2E tests passing).*
- **Production Release Readiness:** **Pending Phase 10–12** *(requires Phase 10 Performance/Lighthouse/WCAG 2.2 AA audit, Phase 11 Pre-Release Audit, and Phase 12 live Vercel HTTPS/HSTS header verification).*

> **Important:** Per project governance, the agent does **not** accept security risks on behalf of the owner.

---

## 1. Dependency Security Audit (`npm audit`)

- **Full & Production Tree Summary:** `info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0` (**total: 0**).
- **Applied Dependency Overrides (`package.json`, owner-approved in Phase 09.4, `--ignore-scripts`):**
  `astro@7.5.3` → `svgo@4.1.0` → (`css-select@7.0.0 overridden`, `css-what@8.1.0 overridden`, `domutils@4.1.2 overridden`).
- **Outdated Check:** Only `typescript` (`5.9.3` → `7.1.2`, major); zero vulnerable packages remain.

| Finding ID | Package & Version | Severity | Advisory / CWE | Exposure & Reachability | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SEC-DEP-01** | `domutils` (`<=4.0.2` → `4.1.2`) | **High** | `GHSA-42h4-gpjh-8xhf`, `GHSA-67qx-9g9r-35qr` | Resolved via owner-approved `overrides`; `npm audit` reports `0` findings. | **Closed / Fixed** |
| **SEC-DEP-02** | `css-select` (`<=6.0.0` → `7.0.0`) | **High** | Transitive via `css-what` & `domutils` | Resolved via owner-approved `overrides`; `astro build` (25 WebP) & `12/12` E2E pass. | **Closed / Fixed** |
| **SEC-DEP-03** | `css-what` (`2.0.0–8.0.0` → `8.1.0`) | **Moderate** | `GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff` | Resolved via owner-approved `overrides`. | **Closed / Fixed** |
| **SEC-DEP-04** | `svgo@4.1.0` | **Moderate** | Transitive via `css-select` & `css-what` | Cleared (`0` vulnerabilities in `npm audit`). | **Closed / Fixed** |
| **SEC-DEP-05** | `astro@7.5.3` | **Moderate** | Transitive via `svgo` | Cleared (`0` vulnerabilities in `npm audit`). | **Closed / Fixed** |

**Override Rationale, Compatibility Evidence, Rollback & Removal Conditions:**
- **Applied Overrides (`package.json`):** `css-select: 7.0.0`, `css-what: 8.1.0`, `domutils: 4.1.2` (`--ignore-scripts`, zero install/postinstall hooks, `engines.node >=20.19.0`).
- **Production Verification Evidence:** `npm audit --json` & `npm audit --omit=dev --json` report **`0` vulnerabilities**; clean `npm ci --ignore-scripts` in `scratch/ci-repro` passed (`429` packages, `0` vulnerabilities); `astro build` (`5` routes, `25` WebP images), `npm run verify:csp`, `npm run verify:skills` (`7/7`), and `npm run test:e2e` (**`12/12`**, `60/60` production + `36/36` prototype matrices) all passed.
- **Rollback Procedure:** Restore pre-Phase 09.4 `package.json` and `package-lock.json` backups (or remove `"overrides"`), then run `npm ci --ignore-scripts`.
- **Override Removal Condition:** Remove `"overrides"` once an upstream `astro` / `svgo` release natively requires `css-select >= 7.0.0`, `css-what >= 8.1.0`, and `domutils >= 4.1.2` with `npm audit` remaining at `0`.

---

## 2. Content Security Policy (CSP) & HTTP Security Headers

Created [vercel.json](../vercel.json) (not deployed) enforcing:

```text
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'sha256-oXtRetJBYI82dFpArZjaClyBuVgqgCgdx4JSLLzkjBw=';
  style-src 'self';
  style-src-attr 'none';
  img-src 'self';
  font-src 'self';
  connect-src 'self';
  object-src 'none';
  base-uri 'none';
  frame-src 'none';
  frame-ancestors 'none';
  form-action 'none';
  upgrade-insecure-requests
```

Additional headers configured for `/(.*)`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

**Verification (Local HTTP Server + Chromium — Not Production):**
- `dist/` HTML inspection: `5` HTML files, `1` deterministic inline `<script type="module">` SHA-256 hash (`'sha256-oXtRetJBYI82dFpArZjaClyBuVgqgCgdx4JSLLzkjBw='`), `0` inline `<style>` blocks, `0` `style=""` attributes, `0` `on*=""` event handlers.
- Chromium enforcement test across all 5 routes (`/`, `/about`, `/projects`, `/projects/sipintar`, `/projects/panjir`): `CSP_VIOLATIONS: []`, `CONSOLE_ERRORS: []`, `EXTERNAL_REQUESTS: []`, `LOCAL_CSP_ENFORCEMENT_PASSED`.
- **HSTS Note:** `Strict-Transport-Security` is intentionally **not** set with `preload` pending owner domain confirmation in Phase 12 (Vercel provides automatic HTTPS).
- **Maintenance Note (`SEC-CSP-01` — Informational):** Whenever `src/scripts/*.ts` changes, the bundled inline script SHA-256 hash in `vercel.json` must be recomputed and verified before deployment.

---

## 3. Application, Privacy & Supply-Chain Audit

| Finding ID | Area | Severity | Evidence & Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **SEC-APP-01** | XSS / DOM Injection | Informational | Zero matches for `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `set:html`, or `dangerouslySetInnerHTML` across `src/`. | **Verified Clean** |
| **SEC-APP-02** | External URLs | Informational | Only 4 HTTPS external links in `dist/`: LinkedIn, GitHub, `sipintar.xyz/login`, and `panjir.my.id/`, all validated by Zod `safeHttpsUrlSchema` with `rel="noopener noreferrer"`. | **Verified Clean** |
| **SEC-PRIV-01** | Secrets & Personal Data | Informational | Zero API keys, private keys, or phone numbers found in `src/`, `public/`, `astro.config.mjs`, `package.json`, or `dist/`. Zero Coursera, draft certification, or quarantined SIPINTAR asset leaks in `dist/`. | **Verified Clean** |
| **SEC-CI-01** | GitHub Actions CI | Informational | Verified `.github/workflows/ci.yml`: `permissions: contents: read`, Node.js `22` LTS (`>=22.23.4`), `npm ci`, full commit SHAs (`actions/checkout@11bd7190...`, `actions/setup-node@1d0ff469...`), Playwright Chromium, `npm run verify:csp`, and `npm run verify:skills` (no deploy/secrets). | **Fixed** |
| **SEC-CSP-02** | Reproducible CSP Tests | Informational | Added `scripts/verify-csp-hashes.mjs` (`npm run verify:csp`) and maintainable Playwright suite `tests/csp-headers.spec.ts` + `tests/csp-server.mjs` asserting enforced `vercel.json` headers across all 5 routes. | **Fixed** |
| **SEC-A11Y-01** | Mobile `44px` Touch Subpixel | Informational | Fixed `GitHub` link `43.9995px` subpixel rounding on `360px` mobile by setting `min-height: 45px` on primary mobile controls (`layout.css`, `components.css`); verified `3/3` repeat runs + `12/12` E2E. | **Fixed** |
| **SEC-SUP-01** | Lockfile & Skills (`7/7` Match) | Informational | `package-lock.json` present; `.gitignore` verified; `npm run verify:skills` passes **`7/7`** (`portfolio-data`, `portfolio-stack`, `antislop`, `humanizer-indonesia`, `caveman`, `frontend-design`, `uizze-ui-design`). | **Verified Clean** |
| **SEC-SUP-02** | `uizze-ui-design` Hash Methodology | **Low** | Forensic check proved `.agents/skills/ui-design` matches quarantine byte-for-byte and `15/15` files match `CHECKSUMS.sha256` on LF; `docs/skills-lock.json` updated to deterministic LF hashes with owner approval; `npm run verify:skills` passes `7/7`. | **Closed / Fixed** |

---

## 4. Remaining Risks & Required Owner Decisions
1. **Dependency Risk Decision (`SEC-DEP-01`–`SEC-DEP-05`):** Confirm temporary acceptance of build-time-only transitive advisories in `astro@7.5.3 -> svgo@4.1.0` until upstream patches ship, **or** approve investigating tested overrides later.
2. **Production Header Verification:** Local header enforcement is verified; live Vercel HTTPS/HSTS verification can only occur during owner-controlled **Phase 12** deployment.
3. **CI Pipeline (`SEC-CI-01`):** Optional SHA-pinned GitHub Actions workflow can be added after owner approves exact action commit SHAs.
