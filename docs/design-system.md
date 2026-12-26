# Design System — portofolio-habibi

Canonical specification for the **Modern Engineering Editorial** visual system (Phase 08C).

## 1. Visual Identity & Color Tokens
Light-first editorial palette with high-contrast dark mode, `4px–8px` subtle radii, and `1px` structural hairline rules:

| Token | Light (`:root` / `[data-theme="light"]`) | Dark (`[data-theme="dark"]`) | Verified Contrast vs Canvas | Role |
| :--- | :--- | :--- | :--- | :--- |
| `--bg` | `#F5F4F0` | `#101112` | — | Primary canvas |
| `--surface` | `#FFFFFF` | `#191B1D` | — | Editorial frame, hover row & control surface |
| `--surface-subtle` | `#EBE9E2` | `#222528` | — | Screenshot framing mat |
| `--ink` | `#171717` | `#F1F1ED` | `16.4:1` (L) / `16.8:1` (D) | Primary text & headings |
| `--muted` | `#525252` | `#A4A6AA` | `7.1:1` (L) / `7.8:1` (D) | Secondary text & metadata |
| `--rule` | `#DDDAD1` | `#2A2D31` | — | Hairline structural borders |
| `--accent` | `#2547D0` | `#91A7FF` | `6.4:1` (L) / `8.4:1` (D) | Links, active indicators & display accent |

## 2. Typography
- **Display / Headings:** Self-hosted `Syne` (`@fontsource/syne@6.0.0`, latin weights `600`, `700`, `800`), fallback `system-ui, sans-serif`.
- **Body / UI:** Self-hosted `Plus Jakarta Sans` (`@fontsource/plus-jakarta-sans@6.0.0`, latin weights `400`, `500`, `600`), fallback `system-ui, -apple-system, sans-serif`.
- **Technical Metadata & Dates:** System `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` with `tabular-nums`.

## 3. Grid, Spacing & Geometry
- **Desktop Max-Width:** `1280px`, `12-column` editorial grid (`min-width: 768px` for Hero, `min-width: 1024px` for Experience/Showcases).
- **Spacing Scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96px` (`--space-1` through `--space-9`).
- **Corner Radius:** `4px` (`--radius-sm`), `6px` (`--radius-md`), `8px` (`--radius-lg`).
- **Touch Targets:** Primary mobile controls (`Brand`, `Theme Switch`, `Menu`, `Primary CTA`, `Hero/CTA links`) enforce `min-height: 44px`.
- **Media Aspect Ratios:** `4:5` centered original portrait (`object-position: 50% 22%`, EXIF stripped, zero AI retouching); `16:9` application screenshots (`object-fit: contain` with subtle dark-mode dimming `brightness(0.92) contrast(1.03)`).

## 4. Homepage Section Order & Project Presentation
1. Compact sticky navigation (`FH.`, `Experience`, `Projects`, `Credentials`, `About`, segmented `Light`/`Dark` switch + deterministic scroll/top-reset section indicator).
2. Hero (career focus `Network Infrastructure, Cybersecurity & Web Development`, full name, concise summary, Résumé PDF CTA, LinkedIn/GitHub links, centered 4:5 original portrait with single-line caption).
3. Professional Experience (concise 12-column summary timeline on `/`, full responsibilities on `/about`; strictly separated from student organizations).
4. Selected Projects (`SIPINTAR` and `PANJIR` only — **visible by default** in alternating 12-column spreads with large authentic screenshots).
5. Licenses & Certifications (structured credential ledger showing status badge only when `expiryDate` is verified, and competency domains otherwise; all Coursera certificates excluded).
6. Technical Competencies (4 preserved domains: `Network Engineering`, `Cybersecurity`, `IT Infrastructure`, `Enterprise Systems`).
7. Education (Telkom University academic record).
8. Organizational & Leadership Experience (separate grouped editorial timeline for `EIM` training staff, `HMSI` GENESIS 2025, and grouped `Nihon no Matsuri EO` roles).
9. Contact band & minimal footer.

## 5. Interaction, Motion & Accessibility (WCAG 2.2 AA Targets)
> **Note:** These are **acceptance targets**; manual WCAG 2.2 AA verification is scheduled for Phase 10.

- **Motion:** `180ms–340ms` `cubic-bezier(0.22, 1, 0.36, 1)` transform/opacity transitions; instant (`0.01ms`) under `@media (prefers-reduced-motion: reduce)`.
- **Keyboard & No-JS:** `2px solid var(--accent)` `:focus-visible`; mobile nav & all sections remain visible when JavaScript is disabled; `localStorage` persistence guarded by `try/catch`.
