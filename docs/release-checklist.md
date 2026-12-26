# Release & Governance Checklist — Phase 14I

- **Date:** 2026-12-26
- **Production URL:** `https://portofolio-habibi23.vercel.app`
- **Repository:** `https://github.com/fakhrihabibi/portofolio-habibi.git` (`main`)

---

## 1. Release Readiness Status

- [x] **Phase 13B.11 Production Verification (`ae7f09a`):** `5/5` HTTP `200`, HTTP `308` → HTTPS, HSTS, strict CSP + `2` SHA-256 hashes, `5/5` canonical & `og:url`, `sitemap.xml` (`5` URLs), `robots.txt`, GitHub Actions CI `success` (`run 51971440766`), Lighthouse `99–100` Perf / `100` A11y / `100` BP / `100` SEO across 30 runs.
- [x] **Phase 14A–14G Security, DAST, QA & Remediation:** `0` npm vulns, `0` DOM sinks, `0` Git history secrets, `0` EXIF/XMP/IPTC leaks across `9` source + `58` WebP assets, `12/12` E2E (`60/60` matrix), and **P2 main-JS-init-failure mobile nav fallback closed** (`DOMContentLoaded` `navReady` guard + regression test).
- [ ] **Owner:** Stage, commit, and push Phase 14G–14I changes manually (`git add`, `git commit`, `git push -u origin main`).
- [ ] **Owner:** Review proposed updated ATS resume (`scratch/master-plan-14/proposed-resume-ats.md`) before replacing `public/resume/Fakhri_Muhammad_Habibi_Resume.pdf`.
- [ ] **Owner:** Configure Google Search Console (add `https://portofolio-habibi23.vercel.app`, verify via HTML meta tag or DNS TXT, submit `https://portofolio-habibi23.vercel.app/sitemap.xml`).
- [ ] **Owner:** Complete manual screen-reader walkthrough (Narrator/NVDA/VoiceOver) and Safari/Firefox spot checks.

---

## 2. Extended Security & Load Testing Tool Status (Phase 14J — Isolated External Tools)

| Tool | Version | License | Status | Result / Limitation |
| :--- | :--- | :--- | :---: | :--- |
| **Gitleaks** | `v8.30.1` | MIT | **Installed & Run** | `0` leaks in Git history & active repo (`29` false positives in `.gitignore`d `.skill-audit-tmp/`) |
| **OSV-Scanner** | `v2.8.1` | Apache-2.0 | **Installed & Run** | `528` packages in `package-lock.json` → `0` vulnerabilities |
| **ExifTool** | `v13.71` | Artistic / GPL | **Installed & Run** | `81` assets + `Resume.pdf` scanned → `0` EXIF/GPS/XMP/IPTC leaks |
| **Grafana k6** | `v2.4.0` | AGPL-3.0 | **Installed & Run** | `21,024` localhost reqs (`6` scenarios), `350.3 req/s`, `0%` err, `p95: 3.00 ms` |
| **OWASP ZAP** | `v2.17.1` | Apache-2.0 | **Blocked** | Requires Java 17+ or Docker (host has Java `1.8.0_51`) |
| **Semgrep** | — | LGPL-2.1 | **Blocked** | No native Windows support without modifying WSL/Docker |

---

## 3. Vercel Verification Checklist for ChatGPT (Authenticated Connector)

1. Confirm latest production deployment built from `fakhrihabibi/portofolio-habibi` (`main`) matches the new Phase 14G–14I commit SHA and status is `READY`.
2. Confirm Node.js runtime remains `22.x` in build logs.
3. Verify Vercel Firewall / Attack Challenge Mode defaults and Hobby bandwidth/request usage quotas.
4. Confirm `0` runtime errors/warnings in post-deployment logs and verify preview deployment protection (`X-Robots-Tag: noindex`).
