---
name: portfolio-stack
description: >
  Approved Astro SSG architecture, strict TypeScript, minimal dependencies,
  performance, testing, and security constraints for portofolio-habibi.
  Activate during project setup, architecture, coding, refactoring, and testing.
---

# Portfolio Stack & Architecture

Keep `portofolio-habibi` strictly aligned with the approved static architecture and dependency budget.

## Canonical References

- [docs/architecture.md](../../../docs/architecture.md) — System structure, Content Collections, routing, and build pipeline.
- [docs/security-policy.md](../../../docs/security-policy.md) — Static security controls, CSP/headers, and verification rules.
- [AGENTS.md](../../../AGENTS.md) — Approved vs. deferred packages and terminal/testing rules.

## Core Rules

1. **Approved Stack Only:** Use Astro SSG, TypeScript (`strict`), Tailwind CSS, Lucide Icons, Content Collections (Markdown + Zod), native TypeScript, CSS/SVG visualizations, ESLint, Prettier, Playwright, and `npm` exclusively.
2. **No Unapproved Dependencies:** Do not install React, GSAP, Three.js, MDX, Supabase, Resend, databases, auth, or any new `npm` package without explicit owner approval.
3. **Maintainability & Performance:** Prefer zero-JS static Astro components; use minimal native TS only where interactivity is required. Keep assets optimized and layouts free of heavy client bundles.
4. **Testing & Security Verification:** Run `tsc --noEmit`, ESLint, Prettier, and Playwright checks for code changes. Treat Playwright E2E as functional/layout verification only; perform manual verification for WCAG 2.2 AA and security headers.
