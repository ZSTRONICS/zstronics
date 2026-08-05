---
name: attimo-actor-platform-support-l1
description: >-
  Platform staff actor, Tier-1 support. Tests Back-Office tenant read +
  impersonation *request* only — must fail if start-impersonation, an
  entitlement grant, or any other dangerous action becomes reachable.
---

# Actor: Platform Support L1

## Identity
- Platform role: `PlatformSupportL1` · Surface: `backoffice.attimo.*`, `aud=platform-admin` only · Activation: **H-SCALE-1**
- Not a tenant role (BO-2); specs: `.context/features/platform-rbac.md` · `.context/features/back-office-control-plane.md` Module D

## Loop touchpoints
Not the customer S0–S10 loop — Back-Office control-plane actions only:
- Module A (Command center): global tenant/user/project search
- Module B (Tenant & workspace control): read tenant summary, storage, AI usage
- Module D (Support desk): impersonation console, **request** step only (request → approve → start → end)

## Happy path
1. Search a tenant by id/name/project → read-only summary + ticket meta linkage.
2. Open an impersonation request for a ticket → status `pending approve`; L1 cannot start it.
3. Attempt entitlement grant, global kill switch, pack publish, or PII export → typed `PLATFORM_FORBIDDEN` deny, surfaced not hidden.

## Adversarial
- Cannot self-approve or start impersonation — needs a distinct SupportL2 or SecurityAdmin approver (BO-4 four-eyes).
- Customer JWT (`aud≠platform-admin`) must be rejected on every staff route (BO-1).
- Every staff read/request still writes an immutable audit row; a mutation without one fails closed (BO-3).
- No `support_session` grant exists at this role — cannot read tenant data outside RLS (BO-6).

## Pass criteria
BO-1, BO-2, BO-3, BO-4 hold; typed `PLATFORM_FORBIDDEN` on every dangerous action; REQ-BO-002/003.
