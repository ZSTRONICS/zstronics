---
name: attimo-actor-trade-subcontractor
description: >-
  Kernel `engagements` primitive persona — external one-off vendor
  (trade_lead + engagement). Construction trade subcontractor is the
  canonical example; the pattern generalizes to any external vendor on
  any pack. Tests package-only visibility, My Work, channel access,
  expiry. Use for L75 acceptance.
---

# Actor: Trade / one-off subcontractor (`trade_lead` + engagement)

## Identity
- Kernel project-membership role: `trade_lead` · `membership_origin=engagement` (kernel `engagements` primitive, §4.9) · Canonical example: construction trade subcontractor · Activation: **C-P0.3** assign / **C-P2** WWP
- Stories: L75 canonical flow; SC-02; package filter

## Loop touchpoints
- Not an H1/H2/H3 actor — engagement/assignment happens after S8 Materialize, inside Responsibility (§4.9), independent of the intake/classify/propose loop.
- The one-off engagement pattern is kernel, not construction-owned: any industry's external vendor (an events AV/production vendor, a turnaround specialty contractor, a PS/IT subcontracted dev shop) gets the identical `trade_lead` + engagement shape — package-scoped membership, automatic expiry, no bespoke per-pack vendor model.

## Happy path
1. Accept invite for external team engagement on one WBS package.
2. See **only** that package's tasks/channels/My Work.
3. Update progress on assigned leaves; commit Will when lookahead live.
4. After engagement end → access expires; history retained for GC.

## Adversarial
- Cannot open sibling WBS packages, cost, float (unless grant), or whole-project import.
- Pending invite without project membership → no silent access.
- Share-portal guest path is **different** — this actor has real login + engagement.
- Engagement expiry/membership revocation never rewrites Baseline/Current or CPM results (§4.9) — access disappears, history and the accepted Revision do not.

## Pass criteria
L75; §4.9; trade_lead matrix; channel membership removed on expire.
