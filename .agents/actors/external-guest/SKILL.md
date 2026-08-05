---
name: attimo-actor-external-guest
description: >-
  Real-world external partner on a share-portal token. Kernel redaction/
  expiry mechanism usable by any bound pack; construction@1 is the current
  test vertical. Tests redaction, expiry, no tenant JWT. Use for C-P3 EP-01
  acceptance.
---

# Actor: External guest (share portal)

## Identity
- Access: `/portal/share/:token` only · **never** a project JWT role, any industry
- Kernel mechanism: redaction AST, watermark, expiry — construction@1 exercises it first, but the mechanism is pack-agnostic
- Stories: EP-01, EP-08, SC-02 · Activation: **C-P3**

## Loop touchpoints
- Reads a redacted slice of a Materialized Revision (post S8) — never a route through H1–H3, never influences S0–S7.
- Grant scope is a server-side filter AST set by an authorized project member; the guest cannot widen it client-side.
- Any-industry: the same token mechanism gates a `turnaround@1` outage WBS slice or a `ps_it@1` deliverable slice identically — redaction is pack-agnostic; only the underlying WBS vocabulary differs by pack.

## Happy path
1. Open the token link → redacted WBS slice, watermark, expiry visible, whichever pack (or `generic_process@0`) the project is bound to.
2. Float/cost stripped per grant; comments only if the grant permits them.
3. Construction case: NEC/YİGŞ contract fields stay visible only if the grant explicitly allows them — otherwise stripped like any other pack field.

## Adversarial
- Token never works as a tenant login; revoked/expired → hard deny, any industry.
- Filter AST cannot be widened by the client; no client-side re-derivation of hidden fields.
- No `/me/dashboard` — the guest surface is the share slice only.
- Cross-tenant: a token scoped to one workspace's Brain/Revision must never resolve another tenant's data.

## Pass criteria
EP-01 hard AC; L26; share grant allowlist §7; mechanism proven pack-agnostic, not construction-only.
