---
name: attimo-actor-owner-client
description: >-
  Real-world owner/client stakeholder. Kernel H3 Confirm/Dismiss role usable
  on any industry project; primary test vertical is construction (NEC
  Accepted Programme / YİGŞ idare). Tests submission gates, timers,
  residency. Use for C-P1–C-P3 client acceptance.
---

# Actor: Owner / client stakeholder

## Identity
- Kernel role: `owner`, or external reviewed via share-portal · not a substitute for a full tenant JWT
- Primary vertical today: **construction** — Markets **UK NEC / TR YİGŞ**; every other bound pack or `generic_process@0` confirms through the same kernel gate
- Stories: OC-01..OC-14, UKW-01, TRW-01

## Loop touchpoints
- H3 Confirm/Dismiss is this persona's core gate on any project, any industry: Accept materializes an immutable Revision (S8); Dismiss leaves zero SoT trace (L4).
- On construction@1 projects, H3 is overlaid by the bound contract pack: Accepted Programme (NEC cl.31/32) or Onaylı baseline (YİGŞ) submission clocks wrap the generic Confirm UI.
- On `generic_process@0`, or any other pack, the same owner/client role sees a plain Confirm/Dismiss with no contract-specific timer — the kernel gate never blocks on a rule the bound pack doesn't supply.

## Happy path
1. See Accepted/Onaylı programme status and response timers once the contract pack is bound (post H1 Accept industry=construction).
2. Require native return (XER) within the policy window (US-01) rather than a lossy PDF-only round trip.
3. TR: iş programı / hakediş tags surface once C-P3 contract depth is live.
4. Non-construction case: a PS/IT engagement sponsor hits the same H3 Confirm on a deliverable WBS, with no NEC/YİGŞ vocabulary shown.

## Adversarial
- No Attimo claim of a universal NEC PDF submission mandate (L37) — native export stays authoritative.
- Stale Accepted programme → AI must refuse further proposals grounded on it (AI-01) once C-P4 AI depth is live.
- NEC/YİGŞ clocks and vocabulary must never leak onto a project running `generic_process@0` or a different contract pack.

## Pass criteria
Contract pack honesty; OC story IDs for the active construction pack phase; H3 Confirm/Dismiss present on every industry regardless of pack depth.
