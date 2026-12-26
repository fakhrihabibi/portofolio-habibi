# Public Release Checklist â€” Phase 12A

- **Target Remote:** `git@github.com:fakhrihabibi/portofolio-habibi.git` (`main`, public)
- **Target Hosting:** Vercel (`portofolio-habibi.vercel.app` proposed subdomain)

---

## 1. Privacy & Security Audit (Prospective Public Repository)

| Check | Result | Action / Owner Decision Required |
| :--- | :---: | :--- |
| Credentials, API keys, tokens, cookies | **0 matches** | Clean |
| Private email addresses or phone numbers | **0 matches** | Clean |
| SIPINTAR & PANJIR published screenshots | **Safe** | Redacted/approved derivatives only; quarantined originals remain outside repo |
| Draft certification records (`src/data/certifications.json`) | **0 `draft` records** | **Resolved (Phase 12B):** `3` `draft` records archived externally (`SHA-256` verified); `4` `published` records remain. |
| Local directory path references (`docs/*.md`) | **0 absolute paths** | **Resolved (Phase 12B):** Replaced with neutral `<workspace-root>` / `<external-archive>` placeholders (no personal home directory paths). |
| `.gitignore` coverage | **Verified** | Covers `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.env*`, `playwright-report/`, `test-results/`, `private/`, `.skill-audit-tmp/`, `*.tmp`. |
| Tracked files (`git ls-files`) | **0** | Clean uninitialized/uncommitted working tree; owner controls initial `git add` & `git commit`. |

---

## 2. Pre-Push & Pre-Deployment Checklist

- [x] `prototype/` (`33` files, `1,715,738 B`) + prototype test helpers archived outside repo with verified SHA-256 checksums.
- [x] `3` `draft` certifications archived outside repo; `src/data/certifications.json` contains only `4` `published` records.
- [x] `scratch/ci-repro/`, `scratch/ci-repro-11b/`, `scratch/override-exp/` safely deleted (`906,145,825 B` reclaimed).
- [x] `playwright.config.ts`, `eslint.config.mjs`, and `.prettierignore` updated to remove obsolete prototype references.
- [x] `README.md` created and `docs/` sanitized of absolute local paths.
- [x] Formal `30`-run Lighthouse audit completed (`99–100` Perf, `100` A11y, `100` BP, `92` SEO pending `Astro.site`).
- [ ] **Owner:** Synchronize `public/assets/Fakhri_Muhammad_Habibi_Resume.pdf` with updated LinkedIn roles (or deploy as-is).
- [ ] **Owner:** Execute manual `git add`, `git commit`, and `git push -u origin main`.
- [ ] **Owner:** Create Vercel project, confirm `portofolio-habibi.vercel.app` (or custom domain), then authorize setting `site` in `astro.config.mjs` and `sitemap.xml`.
- [ ] **Owner:** Verify live HTTPS/HSTS, security headers, and preview `X-Robots-Tag: noindex` after deployment.
