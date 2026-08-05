---
name: attimo-actor-platform-billing-admin
description: >-
  Platform staff actor for commercial ops. Tests plan/credit/entitlement
  overrides within ceiling, four-eyes above ceiling; no impersonation, no
  pack publish, no silent SoT mutation.
---

# Actor: Platform Billing Admin

## Identity
- Platform role: `PlatformBillingAdmin` · Surface: `backoffice.attimo.*`, `aud=platform-admin` only · Activation: **H-SCALE-1**
- Not a tenant role (BO-2); specs: back-office Module E · REQ-BO-008 · platform-rbac four-eyes

## Loop touchpoints
Not the customer S0–S10 loop — Back-Office control-plane actions only:
- Module E (Entitlements, plans, metering): SKU/plan editor, per-tenant entitlement overrides, AI credit packs, usage CSV export
- Module F (Billing ops, scaffold): invoice/dunning view where billing is live

## Happy path
1. Edit plan SKUs (seats, projects, packs, AI units, storage); grant or revoke entitlements within the plan ceiling.
2. Request a grant above ceiling → routes to a second, distinct approver (PlatformOwner or SecurityAdmin) before it takes effect (BO-4).
3. Grant or revoke an AI credit pack; export usage as CSV.

## Adversarial
- Cannot start impersonation — outside `PlatformBillingAdmin`'s permission bundle (Support-only capability).
- Cannot publish a pack to GA — that is PlatformPackAdmin territory, itself four-eyes gated.
- An above-ceiling entitlement grant must never write silently; it stays pending until the second, distinct approver confirms (BO-4).
- Every grant/revoke writes an immutable audit row — a mutation without one fails closed (BO-3).

## Pass criteria
BO-3, BO-4 hold; above-ceiling grants blocked without a second distinct approver; REQ-BO-008.
