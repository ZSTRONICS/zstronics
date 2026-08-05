---
name: attimo-verification
description: >-
  Attimo done-definition checker: §24.4 blast-radius, actor acceptance, phase
  exit — for Phase Alpha, H-P0b, H-SCALE-1, and C-P0…C-P4. Use before claiming
  a feature or phase complete, kernel or pack.
---

# Verification (Attimo)

## Layer
Kernel governance/delivery skill — the done-definition is identical for the kernel
loop, the `construction@1` pack, and Back-Office/H-SCALE-1; only the applicable
cells and actor set change per phase.

## Authority
Bible §24.4 blast-radius, §24.5 Definition of Done · `.context/final/01-master-concept/attimo-master-concept.md`
§3 Phase map, §15 H-P0b exit checklist · `.agents/actors/acceptance-suite/SKILL.md`

## Loop position
Gates H3 Confirm/Materialize (S8) and S10 Learn — nothing is "done" until
Confirm-to-Revision and Learn-store registry gating are proven for whichever
path (pack or generic) is in scope.

## Checklist
1. Approved spec + change manifest green
2. §24.4 cells applicable all green
3. `pnpm typecheck && pnpm test && pnpm build` in touched repos
4. Fleet e2e / actor suite for the activation phase. When the change touches the
   kernel loop, run **both** required paths from master concept §15:
   - Construction path: input → industry/niche HITL → analyze → compile → risk-WBS
     → Accept → revision (e.g. uk-nec-planner / tr-yigs-planner import)
   - Stranger path: same → `generic_process@0` → risk-WBS → Accept (e.g.
     problem-submitter with no deep pack bound)
5. No TODO/stub/fake-ready on runnable paths
6. Update the phase's readiness ledger (`P0-READINESS.yaml` / `ALPHA-READINESS.yaml` /
   `H-SCALE-READINESS.yaml`) and the acceptance report

## Correct phase names
Use **Phase Alpha** (freeze specs/REQs, no Nest loop yet), **H-P0b** (runnable full
loop, gate `alpha_exit_approved`), **H-SCALE-1** (Back-Office control plane, parallel
to H-P0b), **C-P0…C-P4** (construction@1 pack delivery), **H-P1/H-P2** (next packs,
cross-pack analytics). `H-P0a` is superseded — never schedule or verify against it.

## Fail if
- Widget empty without empty→live test; Selected drives analysis; roles in JWT.
- A phase is claimed complete under the wrong name, or against a phase that hasn't
  gated (e.g. C-P1 claimed before C-P0 exit).
- Niche without a deep pack shows only a waitlist row instead of waitlist **and** the
  `generic_process@0` WBS path (L2/L3, §15.3).
- compileRecord missing on a proposal, or a Dismiss leaves any SoT write behind (§15.4).
- A Learn write lands through an unregistered store — must fail closed (§15.5).
- Sales/docs claim "any industry" depth beyond fixture-backed packs (L6, REQ-H-098/REQ-H-120).
