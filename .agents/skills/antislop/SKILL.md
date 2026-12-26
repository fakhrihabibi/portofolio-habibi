---
name: antislop
description: >
  UI implementation and responsive review standards to prevent generic
  AI-generated interfaces. Activate when building, styling, or reviewing
  Astro layouts, components, typography, spacing, and mobile responsiveness.
---

# Antislop UI Standards

Build a restrained, intentional **Professional × Technical** interface that avoids generic AI-generated templates.

## Canonical References

- [docs/design-system.md](../../../docs/design-system.md) — Approved color tokens, typography scale, spacing rhythm, and component patterns.
- [docs/PRD.md](../../../docs/PRD.md) — Page structure and content hierarchy.

## Core Rules

1. **Clear Visual Hierarchy:** Establish hierarchy through deliberate scale, weight, alignment, and whitespace rather than decorative clutter.
2. **Consistent Spacing & Typography:** Follow the spacing and type tokens in `docs/design-system.md`. Maintain readable line lengths and disciplined section rhythm.
3. **Avoid Generic AI Tells:** Do not use unnecessary background gradients, glassmorphism, glow effects, decorative scroll animations, fake/placeholder metrics, or excessive nested cards.
4. **Responsive & Accessible Interactions:** Design mobile-first with clean breakpoint behavior, visible keyboard focus states, semantic HTML landmarks, and sufficient contrast.
5. **Clean Code:** Keep Tailwind classes organized, extract repeated patterns into Astro components, and avoid inline style hacks.
