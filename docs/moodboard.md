# Creative Moodboard & Art Direction — portofolio-habibi (Phase 06B.3)

Canonical art direction and moodboard evaluation for **Phase 06B.3**. `docs/design-system.md` remains untouched pending explicit owner approval.

---

## 1. Creative Identity & Balance
- **Positioning:** **Creative Technologist × Systems Engineer** for **Fakhri Muhammad Habibi** (Telkom University — Information Systems; Network Infrastructure, Cybersecurity NOC/SOC, Web Development).
- **Creative Guidance Balance:** `45%` Expressive Creative Technologist · `40%` Immersive Engineering Showcase · `15%` Experimental Systems Portfolio.
- **Target Audiences:** HR recruiters, Network Infrastructure Engineers, NOC/SOC Managers, Cybersecurity recruiters, Software engineering teams, and Technology hiring managers.

---

## 2. Reference Synthesis (from `docs/design-research.md`)
| Reference | Principle Extracted | Adaptation for `portofolio-habibi` | What NOT to Copy |
| :--- | :--- | :--- | :--- |
| **Dennis Snellenberg** | Oversized name-led kinetic opening | Lead with `Fakhri Muhammad Habibi` at bold responsive scale | Heavy smooth-scroll hijacking or magnetic cursor bloat |
| **Lynn Fisher** | Unapologetic personal voice & bespoke type | Distinct typographic lockup & non-template section cadence | Novelty illustration-heavy single-joke layouts |
| **Patrick David** | Experimental asymmetric scale contrast | Intentional asymmetric offset on display name/chapters | `270px` text clipping on narrow mobile viewports |
| **Shovel Studio** | High-contrast grotesk confidence & visual storytelling | Editorial case-study chapters for `SIPINTAR` & `PANJIR` | E-commerce promotional copy |
| **Rauno Freiberg** | Tactile interaction craftsmanship | Crisp focus/active state feedback & restrained stone surfaces | Minimalism so quiet that recruiter nav disappears |
| **Emil Kowalski** | Purposeful, interruptible motion | `180ms–240ms` `cubic-bezier(0.22, 1, 0.36, 1)` transitions | Library-dependent spring physics when CSS suffices |
| **Stripe Developers** | Engineering-grade technical clarity | Structured role, stack & security annotations per project | Corporate SaaS marketing chrome |

---

## 3. Three Distinct Visual Moodboards (`prototype/moodboards/`)

### Concept A — Expressive Identity (`prototype/moodboards/concept-a.html`)
- **Palette:** Gallery Paper `#F6F5F1`, Deep Obsidian `#0B0D10`, Surface `#EBE9E1`, Cobalt Ink `#1D4ED8` (Dark: `#0B0D10`, `#141820`, `#F6F5F1`, `#60A5FA`).
- **Typography:** `Syne` (Display, OFL-1.1) + `Plus Jakarta Sans` (Body, OFL-1.1) + system `ui-monospace` (index numerals).
- **Composition & Interaction:** Asymmetric name-led hero (`FAKHRI / MUHAMMAD / HABIBI`), single-stream capabilities, and **Signature Interaction 1: Expanding Editorial Curtain** (`grid-template-rows: 0fr → 1fr` on `SIPINTAR` & `PANJIR` with `16:10` cover slot).

### Concept B — Engineering in Motion (`prototype/moodboards/concept-b.html`)
- **Palette:** Architectural Ivory `#F8F7F4`, Forest Slate `#13201B`, Surface `#EEECE5`, Signal Pine `#1F5E46` (Dark: `#101714`, `#18221E`, `#EDEBE4`, `#52B788`).
- **Typography:** `Instrument Serif` (Chapter Headings, OFL-1.1) + `DM Sans` (Body/UI, OFL-1.1) + system `ui-monospace`.
- **Composition & Interaction:** Project-led case-study chapters with `16:9` screenshot + `4:3` architecture diagram slots and **Signature Interaction 2: Scroll-Paced Chapter & Annotation Rail** (sticky desktop rail; horizontal pills on mobile).

### Concept C — Systems as Art (`prototype/moodboards/concept-c.html`)
- **Palette:** Drafting Vellum `#EDEAE2`, Sumi Ink `#141413`, Surface `#E2DFD5`, Vermilion Stamp `#C83E2B` (Dark: `#141413`, `#1D1D1B`, `#EDEAE2`, `#E05A47`).
- **Typography:** `Archivo` (Display, OFL-1.1) + `IBM Plex Sans` (Body, OFL-1.1) + system `ui-monospace` (coordinate tags `[A1]`, `[A2]`).
- **Composition & Interaction:** Japanese experimental graphic print × drafting grid aesthetic without fake terminals/dashboards; **Signature Interaction 3: Coordinate System Switcher** (`[A1] SIPINTAR` / `[A2] PANJIR` with `4:3` architecture slot).

---

## 4. Motion Direction (Native CSS, SVG & Lightweight JS)
| Category | Scope | Timing & Easing | Reduced-Motion Fallback |
| :--- | :--- | :--- | :--- |
| **Essential Interaction Feedback** | Focus rings, curtain/tab toggles, theme switch | `150ms–220ms`, `cubic-bezier(0.22, 1, 0.36, 1)` | Instant state change (`0.01ms`) |
| **Optional Expressive Motion** | Subtle `translateY(12px) → 0` entrance, scroll-rail highlight | `240ms–280ms` (`IntersectionObserver`) | Content rendered immediately visible |
| **Expensive Experimental (Deferred)** | GSAP, Three.js, WebGL shaders | **Not approved** for MVP | N/A |

All approved motion uses native CSS/JS only, stays 100% CSP `'self'` compatible, and requires `< 5 KB` JS.

---

## 5. Comparative Evaluation & Recommended Direction

| Criterion | Concept A (Expressive) | Concept B (Engineering) | Concept C (Systems as Art) |
| :--- | :--- | :--- | :--- |
| **Originality & Personal Brand** | **Highest** | High | **Highest** |
| **Recruiter Usability** | High | **Highest** | Medium-High |
| **Project Storytelling** | Medium-High | **Highest** | High |
| **Mobile Usability & A11y** | High (verified `0` overflow) | High (verified `0` overflow) | High (verified `0` overflow) |
| **Placeholder Flexibility** | High | **Highest** | High |
| **Implementation Complexity** | Low | Low-Medium | Medium |

**Recommended Direction:** **Synthesized Hybrid matching the 45% / 40% / 15% guidance** — lead with **Concept A's** monumental name-led identity (`Syne` + `Plus Jakarta Sans` or `Archivo`), transition into **Concept B's** immersive `SIPINTAR` & `PANJIR` chapters with `16:10`/`16:9`/`4:3` editorial placeholder slots, and adopt **Concept C's** crisp coordinate indexing (`[01]`/`[02]`) for technical specifications.

---

## 6. Required Future Assets & Risks
- **Placeholder-First Assets (to create in Phase 06B.4):** `prototype/assets/profile/portrait-placeholder.svg` (`4:5`), `prototype/assets/projects/sipintar/*` (`16:10`, `16:9`, `4:3`), `prototype/assets/projects/panjir/*` (`16:10`, `16:9`, `4:3`), plus replacement manifest.
- **Risks:** Over-reliance on placeholder frames if not replaced cleanly before Phase 07; font loading budget (mitigated by limiting to 2 families, self-hosted via `@fontsource/*` only when approved).
