---
name: attimo-ui-planning
description: >-
  Pre-code UX planning for Attimo features: persona, flows, IA, concepts,
  states/copy, validation — plus HITL gates, multi-tenancy, and Assistive
  Minimal. Use before building any new screen or wizard.
---

# UI Planning & Brainstorming

## Layer
Kernel product design — before any React/Next code.

## Authority
This skill · `ui-design-system` · `ui-human-centric` · `web-assistive-minimal` · `horizontal-intake` / `loop-engineering` when the feature touches the product loop

## When to load
**Before coding** any UI. Skip only for pure token/CSS refactors with no UX change.

---

## Deliverable (produce before building)

1. **User & job:** persona, expertise, frequency, JTBD, success metric.
2. **Task flow:** happy path + decision points + edges (empty, loading, partial, permission-denied, offline, first-run vs power-user).
3. **Information architecture:** mental-model groups; **one primary action per view**; secondary demoted.
4. **Concepts:** 2–3 layouts; score effort × impact × heuristic fit; pick one with rationale.
5. **States & copy:** real UX copy for every state (incl. empty/error) — no lorem.
6. **Assumptions & validation:** what to test; which actor skills apply.

## Enterprise checklist

- [ ] Roles/permissions (lean JWT + project membership — no fat JWT UI assumptions)
- [ ] Bulk operations where expert density needs them
- [ ] Data density + pagination/virtualization plan
- [ ] Audit/history affordances if SoT mutations exist
- [ ] Multi-tenancy / workspace switching clarity
- [ ] Localization EN/TR + RTL readiness (`i18n-en-tr`)
- [ ] Undo / confirm for destructive actions
- [ ] Density `simple` | `pro`

## Attimo loop checklist (when feature touches intake/loop)

- [ ] H1 Route Accept (industry→niche) — Suggested + Accept/Edit
- [ ] H2 Diagnose Confirm
- [ ] H3 WBS Confirm/Dismiss — `riskFactors[]` visible before Accept
- [ ] Never waitlist-only for stranger niches
- [ ] ≤5 primary confirms per step (L7); Full control escape hatch
- [ ] Immutable revision after Materialize — no silent SoT
- [ ] Analysis views default Baseline+Current (not Selected-as-SoT)

## Anti-patterns in planning

- Dashboard-first composition for a single-job surface
- Hero marketing layouts inside authenticated product
- Card grids for dissimilar jobs
- Skipping permission-denied / empty-tenant states

## Embed rule

> Before coding, output the 6-part plan above. Do not skip edge cases, permissions, or empty/error states. Choose a layout with explicit rationale tied to the user's job and Attimo HITL law when applicable.

## Do not

- Jump to components without the plan.
- Plan construction-only UX that breaks `generic_process@0`.
- Invent screens that bypass Confirm into Propose/Materialize.
