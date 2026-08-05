---
name: attimo-lean-jwt-project-authz
description: >-
  Lean JWT claims, project memberships, teams, one-off engagements.
  Industry-neutral identity/authz shared by every pack. Use when touching
  identity, tenancy authz, or assignee access.
---

# Lean JWT + project authz

## Layer
Kernel — the JwtClaims/membership/engagement model is identical for every industry; packs never add claims to the token.

## Authority
Bible L25, L75, §4.7, §4.9, §7 · AUTHZ-P01..P06

## Loop position
Gates every H1–H3 HITL action and the S8 Materialize write — membership/engagement determines who may Accept/Confirm, regardless of the pack bound at S4.

## Do
- JwtClaims: `sub,email,tenantId,activeWorkspaceId,sid,sessionVersion` only.
- Engagements for external WBS one-offs; package-scoped `trade_lead` generalizes beyond construction — a `turnaround@1` vendor or a `ps_it@1` subcontractor gets the same time-bounded engagement, not a permanent seat.
- Cache ≤60s; fail closed; membershipVersion invalidation.

## Any-industry / generic_process@0
Engagement/membership tables carry no industry column — a `generic_process@0` project assigns responsibility through the same `project_memberships`/engagement primitives (L75) as a `construction@1` project; only the WBS subtree being engaged differs.

## Do not
- Roles/`projectIds` in access token; conflate share portal with engagement.
- Add pack-specific claims (e.g. a construction "trade" enum) to the JWT itself — that belongs in pack-scoped data, not the lean token.
