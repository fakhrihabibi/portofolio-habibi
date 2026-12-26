# Performance Audit Report — Phase 10

- **Date:** 2026-12-26 (Updated Phase 12B)
- **Environment:** Local HTTP/1.1 + gzip server with enforced `vercel.json` headers, Playwright Chromium (`161.0.8219.4`), plus formal Lighthouse `13.9.1` (`HeadlessChrome/159.0.0.0`, `30` runs across 5 routes × mobile/desktop).
- **Lighthouse Status (Phase 12B Completed):** Formal 30-run Lighthouse audit completed (`99–100` Performance, `100` Accessibility, `100` Best Practices, `92` SEO pending `Astro.site`); see [lighthouse-audit.md](lighthouse-audit.md). Real-user field Core Web Vitals remain unavailable until live Vercel traffic.

---

## 1. Performance Budget Compliance (`docs/PRD.md` `NFR-001`)

| Budget Metric | PRD Target | Measured Value (Post-Fix) | Status |
| :--- | :--- | :--- | :---: |
| Initial homepage JS | `<= 50 KB` gzip | **`1,087 B` gzip** (`2,627 B` raw inline ES module) | **Pass** (2.1% of budget) |
| Initial homepage cold transfer | `<= 500 KB` | **`190,734 B` (~186.3 KB)** desktop / **`137,046 B` (~133.8 KB)** mobile | **Pass** (37.3% of budget) |
| Stylesheet (`BaseLayout` CSS) | Minimal render-blocking | **`6,395 B` gzip** (`29,170 B` raw) | **Pass** |
| Self-hosted fonts (`6` WOFF2 files) | Local `'self'` only | `74,024 B` total on disk (`64–75 KB` loaded per viewport) | **Pass** |
| LCP target (Lab Chromium) | `<= 2.5 s` | **`200 ms`** desktop / **`192 ms`** mobile (unthrottled local) | **Pass (Lab)** |
| CLS target (Lab Chromium) | `<= 0.1` | **`0.0086`** desktop / **`0.0277`** mobile (`0.0177 → 0.0086` after fixes) | **Pass (Lab)** |
| INP field target | `<= 200 ms` (field) | Not measurable locally; Lab TBT: `85 ms` desktop / `82 ms` mobile | **Field Unmeasured** |

> **Field vs. Lab Boundary:** Local unthrottled Chromium TBT (`82–85 ms`) is **not** field INP. Real-user field Core Web Vitals require production Vercel traffic or explicit owner approval to install `lighthouse` for throttled 4G Moto G4 simulation.

---

## 2. Per-Route Lab Measurements (Post-Fix)

| Route | Profile | Requests | Compressed Transfer | Decoded Size | LCP (`ms` / Element) | CLS | TBT (`ms`) |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: | :---: |
| `/` | Desktop | 11 | `190,734 B` | `224,732 B` | `200 ms` (`IMG` portrait) | `0.0086` | `85` |
| `/` | Mobile | 10 | `137,046 B` | `171,344 B` | `192 ms` (`IMG` portrait) | `0.0277` | `82` |
| `/about` | Desktop | 8 | `87,122 B` | `117,852 B` | `132 ms` (`P` summary) | `0.0237` | `0` |
| `/about` | Mobile | 7 | `75,310 B` | `106,340 B` | `120 ms` (`P` summary) | `0.0193` | `0` |
| `/projects` | Desktop | 9 | `155,550 B` | `181,149 B` | `120 ms` (`IMG` SIPINTAR) | `0.0010` | `0` |
| `/projects` | Mobile | 8 | `101,726 B` | `127,184 B` | `116 ms` (`IMG` SIPINTAR) | `0.0007` | `0` |
| `/projects/sipintar` | Desktop | 12 | `163,240 B` | `188,993 B` | `120 ms` (`IMG` cover) | `0.0114` | `24` |
| `/projects/sipintar` | Mobile | 11 | `101,046 B` | `127,099 B` | `120 ms` (`IMG` cover) | `0.0189` | `16` |
| `/projects/panjir` | Desktop | 10 | `226,812 B` | `252,523 B` | `128 ms` (`IMG` map) | `0.0114` | `23` |
| `/projects/panjir` | Mobile | 9 | `114,464 B` | `140,475 B` | `116 ms` (`IMG` map) | `0.0189` | `11` |

---

## 3. Applied Optimizations

- Added `fetchpriority="high"` to Hero portrait (`HeroSection.astro`) and primary Case Study cover (`src/pages/projects/[slug].astro`).
- Configured `ProjectShowcaseList.astro` with `eagerFirst={true}` on `/projects` (`loading="eager"` + `fetchpriority="high"` on item 0) while keeping below-the-fold project showcases on `/` lazy-loaded (`loading="lazy"`).
- Verified all `25` generated WebP images carry explicit `width`, `height`, and responsive `srcset`/`sizes`.
