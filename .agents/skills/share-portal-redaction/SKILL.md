---
name: attimo-share-portal-redaction
description: >-
  External share grants, portal token UX, redaction AST, EP-01 — the kernel's
  guest-facing view onto any industry's Revision. Use for C-P3 share service
  after privacy/transfer gates.
---

# Share portal redaction

## Layer
Kernel — redacts a `Revision` (S8 output) for an external guest; the AST strips fields (float, cost)
generically, it does not know or care whether the Revision came from `construction@1` or
`generic_process@0`.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §1 (L74 revision pointers) · Bible L26,
EP-01, §4.5 · Actor: external-guest · Role: privacy

## Loop position
Sits after S8 Materialize: guests only ever see a redacted slice of a Baseline/Current/Selected
Revision, never the live proposal/HITL surface — Suggested/unconfirmed content never reaches a guest.

## Do
- Token ≠ tenant JWT; strip float/cost; watermark; expiry; filter AST server-side.
- Cross-region requires transfer profile.
- Apply the same redaction AST whether the shared Revision is a construction programme, a turnaround
  unit schedule, or a PS/IT deliverable WBS — redaction rules are field-shape rules, not industry rules.

## Any-industry / generic_process@0
An events producer sharing a load-in/show/strike schedule with a venue guest, and a construction PM
sharing a programme with an owner's rep, use the identical token/redaction/watermark path — only the
field set being redacted (cost, float, vendor rate) is configured per field-sensitivity, not per pack.

## Do not
- Expose `/me/dashboard` or any authenticated surface to guests.
- Allow the client to widen filters — the AST is server-side only.
