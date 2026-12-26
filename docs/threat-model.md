# Threat Model — Phase 14A

- **Date:** 2026-12-26
- **System:** `portofolio-habibi` — Static Astro SSG (`output: "static"`) hosted on Vercel (`https://portofolio-habibi23.vercel.app`), source on public GitHub (`fakhrihabibi/portofolio-habibi`).
- **Scope Boundary:** Static HTML/CSS/JS/WebP assets only. **No backend API, no authentication, no database, no server-side sessions, and no form submission endpoints.**

---

## 1. Architecture, Assets & Trust Boundaries

- **Assets to Protect:** Owner identity/reputation, privacy of third-party individuals and redacted badges/name tags/QR codes, integrity of published portfolio content & CSP hashes, GitHub/Vercel account access, and Vercel Hobby bandwidth/request quotas.
- **Trust Boundaries:**
  1. **Local Authoring Workspace → Public GitHub Repository** (prevents accidental push of private source photos, draft credentials, or secrets).
  2. **Public GitHub → GitHub Actions CI & Vercel Build** (supply-chain integrity of `npm` dependencies, SHA-pinned Actions, and build output).
  3. **Vercel Edge CDN → Visitor Browser** (HTTPS/TLS, HSTS, strict CSP, and client-side DOM/storage safety).
- **Data Flows:** Static JSON/Markdown (`src/data/`, `src/content/`) → Zod validation (`src/schemas/portfolio.ts`) → Astro build (`dist/`) → Vercel static edge → Browser (`localStorage` theme preference + progressive-enhancement `<dialog>` lightbox).

---

## 2. STRIDE Threat Assessment

| STRIDE | Applicable Threat | Current Mitigation | Residual Risk |
| :--- | :--- | :--- | :---: |
| **Spoofing** | Repository/account takeover (GitHub or Vercel) | Owner-exclusive Git/deploy control; MFA & branch protection recommended | Low (account hygiene) |
| **Tampering** | Supply-chain compromise (`npm`, GitHub Actions, agent skills); DOM/XSS injection | Exact version pins, `overrides`, `0` npm vulns, SHA-pinned Actions, `7/7` skill SHA-256 verification, strict CSP (`'self'` + exact SHA-256 hashes), `0` DOM sinks, `isSafeGeneratedAssetUrl()` (`/_astro/`) | Low |
| **Repudiation** | Unattributed commits or unverified deployments | Git commit history + Vercel deployment logs | Low |
| **Information Disclosure** | Exposure of private contact info, unredacted badges/name tags/QR codes, EXIF/GPS metadata, or draft records in public repo | All 9 public derivatives stripped of EXIF/GPS/XMP/IPTC (`0` leaks across 58 WebPs); badge/name tags/QR/URLs permanently redacted; `3` draft certs archived externally; `0` secrets in Git history | Low |
| **Denial of Service** | Traffic spikes / DDoS or bandwidth exhaustion on Vercel Hobby plan | Vercel Edge CDN + automatic DDoS mitigation; lightweight static assets (`~200 KB` cold homepage) | Low–Medium (Hobby quota limits) |
| **Elevation of Privilege** | Compromised CI token or clickjacking | `permissions: contents: read` in CI; `X-Frame-Options: DENY` + `frame-ancestors 'none'` | Low |

---

## 3. OWASP Top 10 & ASVS Applicability

- **Applicable:** A03 Injection/XSS (mitigated: static SSG, `0` DOM sinks, strict CSP, URL validation), A05 Security Misconfiguration (mitigated: hardened `vercel.json` headers + HSTS + `verify:csp`), A06 Vulnerable/Outdated Components (mitigated: `0` npm audit vulns, `overrides`, lockfile), A08 Software & Data Integrity Failures (mitigated: SHA-pinned Actions, `verify:skills`, `npm ci`).
- **Not Applicable to Current Static Architecture:** A01 Broken Access Control (server auth), A02 Cryptographic Failures (stored user secrets), A07 Identification & Authentication Failures, A10 SSRF (no server-side fetches).
- **Relevant ASVS Controls:** V14.4 HTTP Security Headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), V5.3 Output Encoding / DOM XSS prevention, V10 Malicious Code / Supply-Chain integrity.
