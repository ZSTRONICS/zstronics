---
name: attimo-web-assistive-minimal
description: >-
  Assistive Minimal (≤5 primary confirms, L7) + Full control web UX — the
  shared surface for /intake and every HITL gate across all industries. Use
  when building web screens, wizards, or dashboards.
---

# Web Assistive Minimal

## Layer
Kernel — this is the UX law (L7) every industry's HITL gate must render through; it has no
construction-specific chrome, only Suggested-chip/Accept/Edit affordances.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §1 (L7 Assistive Minimal), §3 UX
(`/intake` route) · Bible L41–L45, §23 · Role: web · Actors for acceptance

## Loop position
Owns the rendering of every HITL surface: H1 Route Accept (industry+niche), H2 Diagnose confirm, H3
Confirm/Dismiss risk-WBS — plus the `/intake` drop-anything entry before any pack binds. No stage
renders its own bespoke confirm UI; they all compile down to this component contract.

## Do
- ≤5 primary inputs per step (L7); Suggested chips require explicit Accept; Full control always
  reachable as an escape hatch, whether the Suggested industry is `construction@1` or `turnaround@1`.
- Honest empty/loading/error; empty→live tests; density `simple|pro`.
- Analysis widgets bind Baseline+Current only (never a bare Selected default).

## Any-industry / generic_process@0
The same `/intake` wizard — drop files, "we think… [industry] [niche]", Accept/Edit, loop canvas —
renders identically for a construction XER drop and for a `generic_process@0` stranger pasting an
events rider or a PS/IT RFP; only the Suggested chips' content differs, never the ≤5-confirm shape.

## Do not
- Render chart skeletons as if data exists; show CTAs for inactive/unbound domains.
- Ship a C-P0 PDF button; let any pack widen the ≤5-confirm budget for its own HITL gate.
