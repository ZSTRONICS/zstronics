# Real-world platform actors (acceptance personas)

These skills are **not** engineering lanes. They simulate **shipped-product users** of the
Attimo Work System — a horizontal kernel plus Vertical Packs — so acceptance is tested against
researched personas and story IDs, not synthetic checklists.

- **Customer personas** exercise the S0–S10 intake/loop on any shipped surface: today that means
  the `construction@1` Vertical Pack (product bible §16 / §23.3, `.context/plans/ai-schedule-saas-product-bible.md`)
  for construction projects, and `generic_process@0` for every other industry the kernel already
  serves day-0 (L2: no deep pack → same loop via `generic_process@0` + Company Brain, never
  waitlist-only).
- **Platform staff actors** exercise the **Back-Office control plane** (H-SCALE-1) — the separate
  `backoffice.attimo.*` surface under `aud=platform-admin` and platform RBAC — never the customer
  loop and never the customer app as staff.

Product authority: `.context/final/01-master-concept/attimo-master-concept.md` (construction bible
cited above as `construction@1` pack authority). Additional research: `.context/research/`.

## How to use

1. After a feature ships (or in e2e), dispatch the matching actor skill(s).
2. Actor must use **only** the permissions/UI that role has — fail if UI shows forbidden CTAs.
3. Record pass/fail against story IDs into the evidence path noted in `P0-READINESS.yaml` →
   `actor_acceptance` (customer actors) or `H-SCALE-READINESS.yaml` (platform staff actors).
4. Run `acceptance-suite` (`.agents/actors/acceptance-suite/SKILL.md`) before phase exit.

## Actors

| Actor id | RBAC / access | Markets | Activation |
|----------|---------------|---------|------------|
| `problem-submitter` (`.agents/actors/problem-submitter/SKILL.md`) | any member | any industry | H-P0 |
| `project-owner` (`.agents/actors/project-owner/SKILL.md`) | `owner` | UK+TR | C-P0 |
| `project-admin` (`.agents/actors/project-admin/SKILL.md`) | `admin` | UK+TR | C-P0 |
| `planner` (`.agents/actors/planner/SKILL.md`) | `planner` | UK+TR | C-P0 |
| `viewer` (`.agents/actors/viewer/SKILL.md`) | `viewer` | UK+TR | C-P0 |
| `site-lead` (`.agents/actors/site-lead/SKILL.md`) | `site_lead` | UK+TR | C-P2 |
| `trade-subcontractor` (`.agents/actors/trade-subcontractor/SKILL.md`) | `trade_lead` + one-off engagement | UK+TR | C-P0.3+/C-P2 |
| `qs-commercial` (`.agents/actors/qs-commercial/SKILL.md`) | `qs` | UK+TR | C-P3 |
| `hse-officer` (`.agents/actors/hse-officer/SKILL.md`) | `hse` | UK+TR | C-P3 |
| `owner-client` (`.agents/actors/owner-client/SKILL.md`) | owner/client stakeholder | UK NEC / TR YİGŞ | C-P1+ |
| `executive-sponsor` (`.agents/actors/executive-sponsor/SKILL.md`) | exec dashboard consumer | UK+TR | C-P4 |
| `external-guest` (`.agents/actors/external-guest/SKILL.md`) | share portal token | UK+TR | C-P3 |
| `forensic-analyst` (`.agents/actors/forensic-analyst/SKILL.md`) | export-capable planner/QS | UK+TR | C-P0/C-P1 |
| `field-mobile` (`.agents/actors/field-mobile/SKILL.md`) | site/trade mobile | UK+TR | C-P2 |
| `ai-analyst` (`.agents/actors/ai-analyst/SKILL.md`) | `ai.run` consumer | UK+TR | C-P4 |
| `uk-nec-planner` (`.agents/actors/uk-nec-planner/SKILL.md`) | planner + NEC pack | UK | C-P1 |
| `tr-yigs-planner` (`.agents/actors/tr-yigs-planner/SKILL.md`) | planner + YİGŞ pack | TR | C-P1 |

The NEC/YİGŞ, QS, HSE, and trade-subcontractor rows are `construction@1` pack personas — their
rules apply only inside that pack. Every other industry reaches the same S0–S10 stages through
`generic_process@0` until its own deep pack ships (H-P1+).

## Platform staff actors (H-SCALE-1 / Back-Office)

| Actor id | Platform role | Activation |
|----------|---------------|------------|
| `platform-support-l1` (`.agents/actors/platform-support-l1/SKILL.md`) | PlatformSupportL1 | H-SCALE-1 |
| `platform-support-l2` (`.agents/actors/platform-support-l2/SKILL.md`) | PlatformSupportL2 | H-SCALE-1 |
| `platform-sre` (`.agents/actors/platform-sre/SKILL.md`) | PlatformSRE | H-SCALE-1 |
| `platform-billing-admin` (`.agents/actors/platform-billing-admin/SKILL.md`) | PlatformBillingAdmin | H-SCALE-1 |

Platform roles are distinct from tenant roles (BO-2); staff routes require `aud=platform-admin`
and reject customer JWTs (BO-1); every staff mutation writes an immutable audit row (BO-3). No
role gets god-mode by default — dangerous actions need a second, distinct approver (BO-4).

Engineering roles remain under `.agents/roles/` (`.agents/roles/README.md`). Specs:
`back-office-control-plane` + `platform-rbac`.
