# ADR 0001: MVP Static Architecture and Dual-Agent Governance

- **Status:** Accepted
- **Date:** 2026-12-25
- **Owner:** Fakhri Muhammad Habibi

## Context
`portofolio-habibi` is a technical portfolio showcasing work across Network Infrastructure, Cybersecurity (NOC/SOC), Web Development, and Information Systems (`SIPINTAR`, `PANJIR`, `Lirikin`, `WBS Security Audit Research`). The site must meet strict performance budgets (<= 50 KB initial gzipped JS, Lighthouse >= 95), WCAG 2.2 AA accessibility targets, and AppSec standards while being developed in a single-writer dual-agent workflow (Antigravity IDE + Codex).

## Decision
1. **Static-First Architecture:** Adopt Astro SSG with TypeScript `strict` mode, Tailwind CSS, Lucide Icons, Astro Content Collections (Markdown + Zod), native TypeScript interactions, and CSS/SVG visualizations.
2. **Deferred Complexity:** Explicitly defer React, GSAP, Three.js, MDX (unless justified), Supabase, Resend, databases, authentication, and admin dashboards.
3. **Tooling & Hosting:** Use `npm` exclusively (PowerShell 5.1 compatible), ESLint + Prettier, Playwright, GitHub Actions, and Vercel static hosting.
4. **Governance:** Establish `AGENTS.md` as the shared instruction entry point, backed by `docs/architecture.md`, `docs/design-system.md`, `docs/security-policy.md`, `docs/skills-lock.json`, and `docs/project-state.md`.

## Consequences
- Minimal client-side JavaScript overhead and reduced attack surface.
- Clear boundaries for AI agents, preventing unapproved dependencies, fabricated claims, or silent architectural drift.
- Future dynamic features require a new ADR and explicit owner approval.
