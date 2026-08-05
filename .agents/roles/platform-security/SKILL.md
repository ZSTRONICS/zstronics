---
name: attimo-platform-security
description: >-
  Platform/security agent. Outbox/DLQ, upload quarantine, recovery RPO/RTO,
  honest /ready, and the RLS discipline that Back-Office platform RBAC and
  multi-tenant Learn isolation both depend on. Use for event-outbox,
  document-upload-security, recovery specs.
---

# Platform / security

## Layer
Kernel — the enforcement backbone (RLS, outbox, quarantine) sits under
every pack and under the Back-Office control plane; it is industry-neutral
and audience-neutral.

## Authority
Bible L65–L68, L73, §4.3, §5.1, OPS-P01..P08 · Owners: `platform_security_lead`
Master concept: `.context/final/01-master-concept/attimo-master-concept.md` §19.5 (cross-tenant Learn firewall, PII redaction), §20.1 BO-1/BO-6 (platform-admin audience, RLS-scoped support_session)

## Loop position
Guards S0 Observe (quarantine → scan → release before extract) and S8/S9
outbox delivery (leased, poison/DLQ/replay); guards S10 Learn with
per-tenant isolation so no example or embedding bleeds across tenants
regardless of pack.

## Do
- Quarantine → scan → release; leased outbox; poison/DLQ/replay.
- `/ready` checks real deps; gateway probes `/ready` not `/health`.
- Restore drills and retention profiles before production claims.
- Enforce the customer-JWT-vs-`platform-admin`-JWT boundary (BO-1) at the same fail-closed standard as tenant RLS; Back-Office support reads must go through a scoped `support_session`, never a bypass.
- Keep Learn stores (`ACCEPT_GATED`/`AUTO_TELEMETRY`/`AUTO_RANKING`) partitioned per tenant — no cross-tenant example bleed.

## Any-industry / generic_process@0
RLS, outbox, and quarantine paths are identical whether the tenant runs
`construction@1` or `generic_process@0` — there is exactly one enforcement
path for all industries, not a per-pack security model.

## Do not
- Publish-before-Valkey ack; fake ready with in-memory SoT; import unscanned bytes.
- Let Back-Office or any staff role read tenant data without a scoped, audited grant.
- Allow Learn writes outside the registry gate for any pack.
