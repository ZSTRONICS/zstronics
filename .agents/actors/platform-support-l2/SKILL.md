---
name: attimo-actor-platform-support-l2
description: >-
  Platform staff actor, Tier-2 support. Tests approved timeboxed impersonation
  under support_session + audited MFA reset; must not global-kill, grant
  above ceiling, or publish packs.
---

# Actor: Platform Support L2

## Identity
- Platform role: `PlatformSupportL2` · Surface: back-office + customer UI, only inside an active `support_session` · Activation: **H-SCALE-1**
- Not a tenant role (BO-2); specs: `.context/features/platform-rbac.md` four-eyes · REQ-BO-005/006

## Loop touchpoints
Not the customer S0–S10 loop — Back-Office control-plane actions only:
- Module D (Support desk): impersonation console **start/end** step, after a distinct approver clears the request
- Module C (User & identity): customer MFA reset (audited)
- Module E (Entitlements): read-only entitlement view

## Happy path
1. A distinct approver (SupportL2≠self or SecurityAdmin) clears a pending request → L2 starts impersonation; customer-visible banner appears; TTL counts down (BO-5).
2. Reset a customer's MFA for a verified ticket → writes an immutable audit row with reason code (BO-3).
3. View tenant entitlements read-only; a grant above plan ceiling routes to the four-eyes path (Owner/SecurityAdmin), never a direct write.

## Adversarial
- Impersonation session never elevates the customer's own rights — same ceiling as the impersonated user, nothing more (BO-5).
- Cannot read tenant data via RLS bypass outside an active `support_session` scope (BO-6).
- Cannot approve their own impersonation request — approver must be a distinct principal (BO-4).
- Cannot trip the global kill switch or publish a pack to GA — out of role.

## Pass criteria
BO-3, BO-4, BO-5, BO-6 hold; TTL + customer banner enforced; REQ-BO-005/006.
