---
name: attimo-teams-engagements
description: >-
  Workspace internal/external teams and project one-off engagements — the
  kernel's Responsibility actors for any industry. Use when building People UI
  or assigning a work package to an external party.
---

# Teams + engagements

## Layer
Kernel — `Responsibility` and internal/external `Team`/`Engagement` are universal primitives
(companion doc H2); no industry owns "internal vs external" or "one-off engagement."

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §5 (loop Staff step, ResponsibilityProposal)
· Bible L75, §4.7 teams, §4.9 · `lean-jwt-project-authz` skill

## Loop position
Serves the loop's Staff sub-step: an Accepted `ResponsibilityProposal` creates/activates the
engagement; only after that Accept does membership cascade — engagements never self-materialize.

## Do
- `kind=internal|external`; `one_off` requires `ends_at` + primary WBS node.
- Activate → responsibility cascade + engagement membership + package filter, whether the package is
  a construction trade scope, a TA vendor job package, or a PS/IT subcontractor deliverable.
- Complete/cancel → expire access; keep audit history.

## Any-industry / generic_process@0
Same engagement shape assigns a construction subcontractor a trade package, a turnaround vendor a job
package, or an events AV vendor a load-in package — `kind=external` + `ends_at` + primary WBS is
industry-neutral; only the WBS node's label changes.

## Do not
- Force subcontractors/external engagements into standing workspace seats.
- Auto-create share grants from an engagement — that's `share-portal-redaction`'s explicit gate.
