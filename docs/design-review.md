# Professional UI/UX Design Review — Phase 08D & 08D.1 Reassessment

- **Scope:** Post-Phase 08D.1 verification across all 5 static routes (`/`, `/about`, `/projects`, `/projects/sipintar`, `/projects/panjir`)
- **Viewports Inspected:** `1920px`, `1440px`, `1024px`, `768px`, `390px`, `360px` (Light & Dark themes)
- **Standards Applied:** `docs/PRD.md`, `docs/design-system.md`, `frontend-design`, `ui-design/reference/audit.md`, `antislop`
- **Status:** Phase 08D.1 remediation completed and verified (zero unresolved P0, P1, or P2 findings).

---

## 1. Executive Verdict

**Verdict: Approved Editorial Quality (`85 / 100`) — All P0, P1, and P2 Findings Resolved; Ready for Owner Approval Before Phase 09.**

Phase 08D.1 resolved the 3 objective P1 defects and 4 P2 visual/IA refinements identified in Phase 08D (`77 / 100`) without adding dependencies or breaking the Phase 08B modular architecture. Active navigation and case-study chapter highlights reset reliably at `scrollY = 0`, primary mobile controls meet `44×44px` touch targets, the `768px` tablet hero uses a balanced 2-column layout, homepage vertical scroll height dropped by `14–22%`, repetitive `"No Expiry Recorded"` pills and numbered kickers were removed, and `/` vs. `/about` now serve distinct editorial summary vs. full-detail roles.

---

## 2. Overall Design Score & Methodology

- **Baseline Score (Phase 08D):** `77 / 100` (`115.5 / 150`)
- **Reassessed Score (Phase 08D.1):** **`85 / 100`** (`127.0 / 150` raw points)
- **Methodology:** Same 15-category Phase 08D rubric (`1–10` per category, `round((Sum / 150) * 100)`), based strictly on rendered screenshots, DOM metrics, and E2E verification.

---

## 3. Detailed Category Scorecard (Before → After)

| # | Category | Phase 08D | Phase 08D.1 | Evidence Summary |
| :--- | :--- | :---: | :---: | :--- |
| 1 | Art direction & visual identity | 8.0 | **8.5** | Cohesive `#F5F4F0`/`#101112` palette without repetitive `01–07` kickers. |
| 2 | Typography, hierarchy & readability | 8.0 | **8.5** | Cleaner H2 hierarchy and `33.8px` tablet H1 using self-hosted `Syne` + `Plus Jakarta Sans`. |
| 3 | Layout, alignment, spacing & rhythm | 7.0 | **8.5** | `768px` 2-col hero eliminates tablet void (`844px → 480px`); total height reduced `14–22%`. |
| 4 | Color palette & light/dark consistency | 8.0 | **8.5** | Verified high contrast + dark-mode screenshot dimming (`brightness(0.92) contrast(1.03)`). |
| 5 | Hero composition & original portrait framing | 8.0 | **8.5** | Centered 4:5 portrait (`500×625`) with single-line non-wrapping caption across all widths. |
| 6 | Professional experience presentation | 8.5 | **8.5** | Concise 12-col reverse-chronological summary on `/`; full details on `/about`. |
| 7 | Organizational experience presentation | 8.5 | **8.5** | Grouped `Nihon no Matsuri EO` timeline cleanly separated from professional roles. |
| 8 | Certification & credential presentation | 6.5 | **8.5** | Removed 4× `"No Expiry Recorded"` pills; column 4 now shows competency domains unless expiry is verified. |
| 9 | Project showcase & case-study storytelling | 7.5 | **8.0** | `#overview` rail highlight fixed; case-study prose remains concise pending `P3-02` owner technical notes. |
| 10 | Navigation & information architecture | 7.0 | **8.5** | Deterministic scroll/top reset + clear `/` summary vs. `/about` full-detail differentiation. |
| 11 | Mobile experience & touch interactions | 7.0 | **8.5** | Primary mobile controls (`360px`) verified `>= 44px` with zero horizontal overflow. |
| 12 | Motion design & micro-interactions | 7.5 | **8.5** | `requestAnimationFrame` scroll tracking + `hashchange` + `prefers-reduced-motion` compliance. |
| 13 | Accessibility & usability | 8.0 | **8.5** | `:focus-visible`, `44px` touch targets, no-JS fallback verified; manual WCAG 2.2 AA audit remains for Phase 10. |
| 14 | Originality & anti-AI-slop quality | 7.5 | **8.5** | Redundant numbered ALL-CAPS kickers removed; zero decorative cards/gradients/fake terminals. |
| 15 | Recruiter experience & credibility | 8.5 | **8.5** | Fast 5-second scan; static Resume PDF (`P3-01`) still awaits owner update. |

---

## 4. Prioritized Findings (Objective Usability vs. Subjective Polish)

### P0 — Release-Blocking Defects
*None confirmed.* Zero horizontal overflow, zero broken images, zero console errors, zero draft/private data leaks, and all 5 production routes render cleanly.

### P1 — High-Priority Objective Usability & Functional Defects

| ID | Type | Observed Screen / Evidence | Affected Files | Concrete Correction |
| :--- | :--- | :--- | :--- | :--- |
| **P1-01** | Objective bug | Sticky nav highlights `Credentials` and case-study rail highlights `Engineering Notes` even when scrolled back to top (`home-1024-light.png`, `home-768-light.png`, `sipintar-1024-dark.png`). | `src/scripts/reveal.ts` | Track all intersecting sections and select the topmost in DOM order; clear active nav highlight when `window.scrollY < 120` on `/` and default `#overview` at top of `/projects/[slug]`. |
| **P1-02** | Objective mobile UX | Mobile header controls (`Light`/`Dark` `29px`, `Menu` `36px`) and inline hero links (`~24–26px`) sit below `44px` ergonomic touch height (`home-360-dark.png`, `audit-metrics.json`). | `src/styles/layout.css`, `src/styles/components.css` | Increase mobile touch target padding/min-height (`min-height: 40px–44px`) on `.theme-switch button`, `.menu-toggle`, and `.hero-links a` below `768px`. |
| **P1-03** | Objective responsive layout | At `768px` tablet (`home-768-light.png`), hero collapses to 1 column leaving an empty right half (`844px` tall) and H1 drops to `32.2px`; homepage vertical height reaches `9,839px` at `360px` (`audit-metrics.json`). | `src/styles/layout.css`, `src/styles/components.css` | Switch `.hero-grid` to a 2-column layout at `min-width: 768px` (`1.35fr 0.65fr`), adjust `.hero-name` clamp floor for tablet, and tighten `.section` / `.exp-row` vertical padding by ~15–20%. |

### P2 — Medium-Priority Visual Craft & IA Refinements

| ID | Type | Observed Screen / Evidence | Affected Files | Concrete Correction |
| :--- | :--- | :--- | :--- | :--- |
| **P2-01** | Visual craft | All 4 rows in `#certifications` repeat an identical bordered box `"No Expiry Recorded"` (`home-1440-light.png`), drawing attention to missing metadata instead of credential value. | `src/components/CertificationsSection.astro`, `src/styles/components.css` | Render the status badge **only** when `expiryDate` is verified (`Active` or `Expired`); otherwise display the credential competency domain (`Network Engineering`, `Enterprise Systems`) in column 4. |
| **P2-02** | Anti-slop / Typography | Repetitive numbered ALL-CAPS kickers (`01 — PROFESSIONAL EXPERIENCE` directly above `Professional & Laboratory Experience`) add visual noise and read as a template tell (`home-1440-light.png`). | `src/pages/index.astro`, `src/components/CertificationsSection.astro`, `src/components/FocusAreasGrid.astro` | Drop decorative numbers `01–07` on non-sequential homepage sections and remove kickers that merely duplicate the `h2` text. |
| **P2-03** | Visual polish | Portrait figcaption wraps awkwardly onto 2 lines at `1024px` (`home-1024-light.png`); bright white app screenshots glare slightly in dark mode (`home-1440-dark.png`, `sipintar-1024-dark.png`). | `src/components/HeroSection.astro`, `src/styles/components.css` | Simplify caption to a single clean line (`Telkom University · Information Systems`) and add subtle `html[data-theme="dark"] .media-frame--screen img { filter: brightness(0.94) contrast(1.02); }`. |
| **P2-04** | IA / Content | `/about` duplicates ~85% of `/` verbatim (`about-1440-light.png`). | `src/pages/about.astro` | Keep `/about` focused as a printable/scannable full CV view with Languages & extended details, or trim homepage Experience/Org descriptions slightly so `/` acts as an editorial summary and `/about` provides the full log. |

### P3 — Low-Priority / Content-Dependent Improvements

| ID | Type | Observed Screen / Evidence | Affected Files | Concrete Correction |
| :--- | :--- | :--- | :--- | :--- |
| **P3-01** | Content parity | Static `Fakhri_Muhammad_Habibi_Resume.pdf` does not yet include `INTERPOL` (`Jul–Sep 2026`), `EIM` OS Lab Assistant (`Sep 2026–Present`), or updated `Nihon no Matsuri EO` / `GENESIS 2025` dates. | `public/resume/Fakhri_Muhammad_Habibi_Resume.pdf` | Regenerate/update Resume PDF only after explicit owner approval. |
| **P3-02** | Case study depth | `SIPINTAR` and `PANJIR` `Engineering Notes` are concise (5–8 lines) pending owner technical details (`sipintar-1024-dark.png`). | `src/content/projects/{sipintar,panjir}.md` | Expand architecture, engineering decisions, and testing outcomes once owner supplies verified facts. |

---

## 5. Recruiter Perspective Assessment (10-Second Scan)

| Recruiter Question | Pass? | Observed Experience |
| :--- | :---: | :--- |
| Who is Fakhri Muhammad Habibi? | **Yes** | Immediately clear above the fold with full name, authentic centered portrait, and Telkom University context. |
| What is his technical specialization? | **Yes** | Clear kicker (`Network Infrastructure, Cybersecurity & Web Development`) and 4-domain competency index. |
| Professional vs. organizational involvement? | **Yes** | Cleanly separated into `#experience` (EIM, INTERPOL, SISJAR, OS Lab, Diskominfo) vs. `#organizations` (EIM Training Staff, HMSI GENESIS 2025, grouped Nihon no Matsuri EO). |
| Verified certifications & competencies? | **Partial** | Clear separation of BNSP/MTCNA vs. SAP training and zero Coursera clutter, but 4× `"No Expiry Recorded"` pills weaken visual polish. |
| Contributions to SIPINTAR & PANJIR? | **Yes** | Visible by default with authentic dashboards/GIS maps, explicit personal role (`Teller Module` / `Full-Stack Developer`), and working live + case-study links. |
| Access to resume & professional links? | **Yes** | Primary `Download Résumé (PDF)` button + `LinkedIn` & `GitHub` visible above the fold and in the contact band/footer. |

---

## 6. Effort vs. Visual Impact Matrix

| Item | Effort | Visual / UX Impact | Recommended Timing |
| :--- | :--- | :--- | :--- |
| **P1-01** Active nav & chapter rail reset | Low (~15 min) | High (fixes visible wrong-section bug) | Phase 08D.1 (Before Phase 09) |
| **P1-02** Mobile 44px touch targets | Low (~15 min) | High (improves mobile ergonomics & WCAG AAA) | Phase 08D.1 (Before Phase 09) |
| **P1-03** 768px tablet hero + tighter vertical rhythm | Low–Med (~30 min) | High (eliminates tablet void & trims ~1,200px scroll) | Phase 08D.1 (Before Phase 09) |
| **P2-01** Remove 4× `"No Expiry Recorded"` pills | Low (~10 min) | High (elevates credentials credibility) | Phase 08D.1 (Before Phase 09) |
| **P2-02** Trim redundant `01–07` ALL-CAPS kickers | Low (~15 min) | Medium–High (removes remaining AI-editorial tell) | Phase 08D.1 (Before Phase 09) |
| **P2-03** Portrait caption + dark-mode image dimming | Low (~10 min) | Medium (cleaner 1024px & dark mode polish) | Phase 08D.1 (Before Phase 09) |
| **P3-01 / P3-02** Resume PDF & deeper case studies | Owner-dependent | Medium | When owner supplies updates |

---

## 7. Elements That Should Remain Unchanged

- **Color Palette & Contrast Tokens:** `#F5F4F0`/`#FFFFFF`/`#171717`/`#2547D0` (Light) and `#101112`/`#191B1D`/`#F1F1ED`/`#91A7FF` (Dark) are distinctive, mature, and high-contrast.
- **Self-Hosted Typography:** `Syne` + `Plus Jakarta Sans` WOFF2 via Fontsource (zero external font requests).
- **Original Centered 4:5 Portrait:** Framing (`500×625`, `object-position: 50% 22%`) is balanced and authentic.
- **Visible-by-Default Alternating Project Showcases:** `SIPINTAR` and `PANJIR` read far better without curtains.
- **Grouped Organization Timeline:** `Nihon no Matsuri EO` multi-role grouping and strict Professional vs. Organizational separation.
- **Clean Modular Architecture:** 5 CSS layers, 4 leaf client TS modules (`2.6 KB` inline JS), centralized `src/lib/assets.ts` and `src/lib/portfolio.ts`.

---

## 8. Resolution Status & Recommended Next Action

- **Resolved in Phase 08D.1:** `P1-01`, `P1-02`, `P1-03`, `P2-01`, `P2-02`, `P2-03`, `P2-04`.
- **Remaining Owner-Dependent Items:** `P3-01` (Resume PDF parity) and `P3-02` (deeper case-study notes when owner supplies verified details).
- **Recommended Next Action:** Await owner visual approval of Phase 08D.1 (`85 / 100`), then proceed to **Phase 09 — Security Hardening (`vercel.json` CSP/headers, `npm audit` review) & Performance/Lighthouse Audit**.
