---
name: portfolio-data
description: >
  Source-of-truth, content validation, privacy, and responsible disclosure rules
  for portofolio-habibi. Activate when authoring, editing, or reviewing personal
  bio, project case studies, metrics, skills, or content collection entries.
---

# Portfolio Data Governance

Enforce factual accuracy, privacy, and responsible disclosure across all portfolio content.

## Canonical References

- [docs/PRD.md](../../../docs/PRD.md) — Approved scope, featured projects (`SIPINTAR`, `PANJIR`, `Lirikin`, `WBS Security Audit Research`), and `[Pending Owner Confirmation]` items.
- [docs/security-policy.md](../../../docs/security-policy.md) — Privacy, secret hygiene, and responsible disclosure requirements.

## Core Rules

1. **No Fabricated Claims:** Never invent personal history, education, certifications, metrics, uptime numbers, or technical experience. Keep unconfirmed items unpublished or marked `[Pending Owner Confirmation]`.
2. **Content Validation:** Validate all Markdown + Zod content collection entries against schema requirements before build. Distinguish acceptance targets from measured results.
3. **Privacy & Secret Hygiene:** Never commit personal contact details not approved for publication, private credentials, tokens, or internal infrastructure identifiers.
4. **WBS Responsible Disclosure:** For `WBS Security Audit Research` and any security case study, describe methodology, defensive posture, and sanitized findings only. Never publish live exploits, unredacted credentials, PoC payloads, or sensitive target internals.
