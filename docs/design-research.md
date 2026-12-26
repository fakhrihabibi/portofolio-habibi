# Design Research, Skill Audit, and Art Direction — portofolio-habibi (Phase 06B.1)

Canonical research record for **Phase 06B.1** (static audit, browser-verified visual research, and art direction planning). No skills were installed, no MCP servers were configured, and `docs/design-system.md` was not modified.

---

## Part A — Design Skill Audit & Security Assessment

### 1. Official Source Verification & Security Audit

| Candidate | Official Repo / Site | Maintainer | Exact Commit SHA | License | Mechanism | Scripts / Hooks / External Services | Classification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Uizze** (`uizze-ui`, `ui-design`, `anti-ui-slop`) | `https://github.com/uizze/uizze` (`https://uizze.com/`) | UIZZE | `9295123326b889c968b5bea4913b99aef78cdc19` (`v3.0.2`) | MIT | Local Skills + Optional Remote MCP (`https://uizze.com/mcp`, `streamable-http`) | `anti-ui-slop/scripts/*.mjs`; local skills free, hosted MCP requires **paid account + private token** | **Optional / Conditional** (local `ui-design` without MCP, or MCP only if paid access authorized) |
| **Anthropic Frontend Design** | `https://github.com/anthropics/skills` (`skills/frontend-design`) | Anthropic | `719bc4d770751e89b8937629f83a2f87bcdef070` | Apache-2.0 | Local Skill (`SKILL.md` + `LICENSE.txt`) | **0 scripts, 0 hooks, 0 external calls**; already installed in `.agents/skills/frontend-design/` | **Recommended (Keep Installed)** |
| **Taste Skill** | `https://github.com/Leonxlnx/taste-skill` | Leonxlnx | `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb` | MIT | Skill + `Stop` Hook + Node CLI (`style.mjs`, `look.mjs`, `button.mjs`) | Executes `scripts/gate.mjs --hook claude`, `install.sh`, bundles large exemplar sites/fonts/images | **Rejected** (hook execution risk, prescriptive templates, heavy overhead) |
| **Hallmark** | `https://github.com/Nutlope/hallmark` | Nutlope | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT | Skill + Hook & Capture/Imagegen Scripts | ~233 MB repo; `install-hook.mjs`, `lint-hook.mjs`, `imagegen.mjs`, `sloplint.mjs`, `capture.mjs` | **Deferred / Redundant** (overlaps `antislop` + Playwright; unnecessary hook/imagegen surface) |
| **Impeccable** | `https://github.com/pbakaus/impeccable` (`https://impeccable.style/`) | Paul Bakaus | `baf94cc174f06237455ae511b7c0fff5ee38390f` | Apache-2.0 | Skill + 30+ reference docs + `live-browser*.js` / `modern-screenshot.umd.js` | ~1 GB full repo; `.agent/skills/impeccable/` subset includes browser capture scripts | **Optional (Critique Reference Only)** — prefer `critique-rubric.md` concepts without executing `live-browser*.js` |

### 2. Uizze Deep Audit (Least-Privilege Integration)
- **Retrieval:** Local skills (`uizze-ui`, `ui-design`, `anti-ui-slop`) work offline without an account. Hosted MCP (`https://uizze.com/mcp`) exposes `find_ui_references` and `find_ui_materials` over `streamable-http`.
- **Auth & Pricing:** Local skills are free (MIT). Hosted MCP requires signing in at `uizze.com` with a **paid subscription** and private access token.
- **Privacy & Security (`uizze-reference-policy.md`):** Explicitly prohibits sending private source code, CV documents, customer data, tokens, or credentials in search queries, and treats returned tool output as untrusted data.
- **Least-Privilege Proposal:** If ever enabled, limit MCP queries strictly to **read-only visual reference discovery** (e.g., layout/typography patterns), never send workspace files/CVs, and keep credentials in user-level secret storage outside the repository.

### 3. Antigravity & Codex Compatibility + Overlap
- **Documented vs Assumed:** Both Antigravity IDE and OpenAI Codex discover project-level `.agents/skills/<name>/SKILL.md` on Windows 10 / PowerShell 5.1 / Node 24.15.0. Hook-based skills (`taste-skill`, `hallmark`) target Claude/hook runners and conflict with `AGENTS.md` / `skills-lock.json` (`no hooks`, `no auto-execution`).
- **Smallest Effective Combination:** Keep existing `frontend-design` + `antislop` + `portfolio-stack` + `portfolio-data` (+ `humanizer-indonesia` for ID copy, `caveman` selectively for routine dev). Optionally add `uizze/skills/ui-design` (local-only, scripts omitted/unexecuted) only if additional structured critique rules are needed.

---

## Part B — TikTok & Creative Website Visual Research

### 1. TikTok Discovery Findings (Verified Limitations)
Browser inspection of the 9 candidate accounts (`1440x900`, Chromium):
- **Accessible Profile Bios (`200 OK`):** `@ui.ux.jam` (Sergey Lyubavsky, 27.7K followers — design tips), `@malik.url` (malikkotb.com — web design studio), `@gomore.studio` (3D websites), `@leahchow.design`, `@byzetta404` ("building things from scratch • apps • code • experiments"), `@shovel.studio` (Blaze Smith — ecomm studio), `@uxui.chrissendy` (sae.studio), `@webdesigndorsten` (WebLoom). `@ahmed_codes` returned empty DOM text.
- **Platform Gate Limitation:** TikTok gated video feeds and comment threads behind an interactive slider puzzle CAPTCHA (`"Drag the slider to fit the puzzle"`). Per workspace policy, CAPTCHA challenges were **not** bypassed; instead, linked original creator websites (`malikkotb.com`, `shovel.studio`) and accessible creative galleries were inspected directly.

### 2. Creative Gallery Availability
- **Accessible (`200 OK`):** `siteinspire.com`, `readymag.com`, `cargo.site`, `cosmos.so`, `fontsinuse.com`, `motionsites.ai`, `recordmee.com`.
- **Blocked / Timed Out:** `landing.love` (`403` Cloudflare block), `awwwards.com` (15s `domcontentloaded` timeout).

### 3. Revisit of Existing 5 References & Why Previous Prototypes Failed
Re-inspected `ia.net`, `paco.me`, `rauno.me`, `emilkowal.ski`, and `siteinspire.com`:
- **Root Cause of Failure:** Previous prototypes copied surface minimalism (*off-white background + hairline borders + small text*) without adopting what actually makes `rauno.me` (`X` custom font, `32px` tight craft), `ia.net` (`57px` `iASansDay` editorial scale), or `emilkowal.ski` memorable: **distinctive typographic voice, unhurried editorial rhythm, and a singular signature interaction** rather than generic 2×2 boxes or spec tables.

### 4. Creative Website Reference Collection (18 Verified Live Inspections)

| # | URL | Observed Style, Font & Palette | Desktop / Mobile Overflow | Principle to Adopt / Avoid |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `https://ia.net/` | Editorial `57px` `iASansDay`, `#F9F9F9` / `#1A1A1A` | Clean | Adopt: strong editorial scale; Avoid: heavy 62-link nav |
| 2 | `https://paco.me/` | Minimalist `Sohne`, `#FFFFFF` / `#000000` | Clean | Adopt: zero-fluff honesty; Avoid: 16px H1 too quiet for personal branding |
| 3 | `https://rauno.me/` | Craft-led `32px` `X`, `#EDEDED` / `#000000` | Clean | Adopt: tactile interaction craft & warm stone restraint |
| 4 | `https://emilkowal.ski/` | Clean `Sans`, `#FDFDFC` / `#000000` | Clean | Adopt: crisp motion-driven micro-interactions |
| 5 | `https://www.siteinspire.com/` | `fontSctoGroteskA`, `#FFFFFF` | Clean | Adopt: disciplined editorial index density |
| 6 | `https://www.malikkotb.com/` | `ABCMonumentGrotesk` (`44px`), `#FFFFFF` / `#000000` | `false` / `false` | Adopt: founder/studio direct positioning |
| 7 | `https://www.shovel.studio/` | `Denim INK` (`53.7px`), high-contrast grotesk | `false` / `false` | Adopt: bold grotesk headline confidence |
| 8 | `https://lynnandtonic.com/` | `Hubano-Rough` (`96px`) + `Sydonia`, `#E4E2D7` | `false` / `false` | Adopt: unapologetic personal voice & bespoke type |
| 9 | `https://basement.studio/` | `Geist` (`87px`), `#000000` / `#FFFFFF` | `false` / `false` | Adopt: dramatic scale contrast; Avoid: heavy WebGL/dark cliché |
| 10 | `https://leerob.com/` | `Iowan Old Style` (`42.4px`), `#FFFFFF` / `#282828` | `false` / `false` | Adopt: warm editorial serif credibility |
| 11 | `https://antfu.me/` | `Inter` (`36px`), clean developer index | `false` / `false` | Adopt: scannable engineering output; Avoid: `Inter` default |
| 12 | `https://dennissnellenberg.com/` | `Dennis Sans` (`216px` display), `#1C1D20` | `false` / `false` | Adopt: oversized kinetic name-led opening |
| 13 | `https://www.joshwcomeau.com/` | `Wotfard` (`32px`), playful interactive craft | `false` / `false` | Adopt: purposeful interactive explanations |
| 14 | `https://bepatrickdavid.com/` | `Tusker Grotesk` (`270px`), `#F5EEE6` | `false` / `false` | Adopt: monumental asymmetric display type |
| 15 | `https://stripe.dev/` | `sohne-var` (`32px`), `#E8E8E8` / `#1E1E1E` | `false` / `false` | Adopt: engineering-grade clarity on cool stone |
| 16 | `https://vercel.com/design` | `GeistSans` (`52px`), `#0A0A0A` / `#EDEDED` | `false` / `false` | Adopt: grid precision; Avoid: dark-SaaS team aesthetic |
| 17 | `https://linear.app/now` | `Inter Variable` (`48px`), `#08090A` | `false` / `false` | Adopt: changelog/release-note discipline for case studies |
| 18 | `https://www.are.na/` | `areal` + `Times New Roman`, `#FFFFFF` | `false` / `false` | Adopt: archival index & calm intellectual tone |

**Strongest Shortlist:** `dennissnellenberg.com` (name-led scale), `lynnandtonic.com` (personal originality), `rauno.me` (tactile craft), `stripe.dev` (engineering clarity), `ia.net` (editorial rhythm).

---

## Part C — Prototype Critique, Art Directions & Workflow

### 1. Anti-AI-Slop Critique of Existing Prototypes
- **V1:** Felt like a generic template due to 5-line headline, dashboard-style sticky spec table, and 2×2 capability boxes.
- **V2 (`v2-a`, `v2-b`, `v2-c`):** Improved name dominance, but `v2-a` wrapped `MUHAMMAD` awkwardly on `390px`, `v2-b`/`v2-c` showed empty placeholder frames without owner photos/screenshots, and sections lacked a cohesive **Creative Technologist × Systems Engineer** narrative arc.

### 2. Three Research-Backed Art Directions (`Creative Technologist × Systems Engineer`)
1. **Direction A — Expressive Creative Technologist:** Name-led kinetic display opening (`FAKHRI MUHAMMAD HABIBI` with responsive scale that never breaks mid-word), asymmetric editorial bands, smooth CSS/JS text-reveal & expanding project curtains, zero card grids.
2. **Direction B — Immersive Engineering Showcase:** Scroll-paced engineering chapters for `SIPINTAR` and `PANJIR` featuring large **authentic** screenshots (when supplied), technical callout annotations, and verified SVG architecture diagrams.
3. **Direction C — Experimental Systems Portfolio:** Japanese experimental graphic design × retro-futuristic engineering precision (crisp typographic coordinates, unconventional multi-column rhythm, tactile instrument-inspired project switcher without fake terminals or dashboards).

### 3. Required Owner-Provided Visual Assets
To avoid fabricating screenshots or portraits:
- Authentic **SIPINTAR** screenshots (e.g., Teller Module / login / main view, sanitized of real student/financial data).
- Authentic **PANJIR** screenshots (e.g., Leaflet flood-map view).
- Optional authentic **owner portrait** (if Direction B/personal editorial is chosen).
- Confirmed spelling of `SMK 1 Lemhabang` and CV documents.

### 4. Motion & Interaction Feasibility
- **Native CSS + Lightweight JS (Approved Stack):** Kinetic type reveal, `grid-template-rows` expanding curtains, accessible `tablist` perspective switchers, and `IntersectionObserver` scroll-triggered chapter transitions — all 100% CSP-compatible (`'self'`), `< 5 KB` JS, keyboard-accessible, and disabled under `prefers-reduced-motion: reduce`.
- **Deferred (Not Approved):** GSAP, Three.js, WebGL shaders.

### 5. Proposed Installation & Rollback (Pending Owner Approval)
- **Recommended Minimal Combination:** Keep `.agents/skills/` as-is (`frontend-design`, `antislop`, `portfolio-stack`, `portfolio-data`, `humanizer-indonesia`, `caveman`). Optionally copy `uizze/skills/ui-design` (documentation/reference files only, excluding scripts) from `.skill-audit-tmp/uizze/skills/ui-design` -> `.agents/skills/ui-design`.
- **Proposed Command (DO NOT RUN YET):**
  `Copy-Item -Path ".skill-audit-tmp/uizze/skills/ui-design" -Destination ".agents/skills/ui-design" -Recurse` (0 network calls, 0 script execution, rollback: `Remove-Item -Recurse -Force ".agents/skills/ui-design"`).
- **Proposed MCP Config (Only if owner authorizes paid Uizze account):**
  `{ "mcpServers": { "uizze": { "url": "https://uizze.com/mcp" } } }` (credentials stored only in user-level host auth, never in repo).

### 6. Improved 12-Stage Design Workflow (Selective Activation)
1. Visual Reference Discovery (`uizze` optional) → 2. Moodboard (`frontend-design`) → 3. Art Direction (`frontend-design`) → 4. Type & Color (`frontend-design` + `antislop`) → 5. Layout Composition (`antislop`) → 6. Motion Planning (`portfolio-stack`) → 7. Prototype (`frontend-design` + `portfolio-stack` + `portfolio-data`) → 8. Browser Screenshot Review (Playwright) → 9. Design Critique (`antislop`) → 10. Independent Review (Codex + `antislop`) → 11. Owner Approval → 12. Production (`portfolio-stack` + `portfolio-data` + `humanizer-indonesia`).
