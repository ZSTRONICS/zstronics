---
name: attimo-transactional-outbox
description: >-
  Implements Postgres outbox, Valkey fan-out, DLQ, replay, inbox idempotency.
  Industry-neutral event pipeline shared by every pack. Use when adding or
  fixing domain events.
---

# Transactional outbox

## Layer
Kernel — the outbox/DLQ pipeline carries events for every industry/pack; no pack owns its own event bus.

## Authority
Bible L53, L66, §5, §5.1 · OPS-P01..P08 · `.context/features/event-outbox-contracts.md` ·
shipped reference: `p-scheduler-tenancy/src/infrastructure/outbox/outbox-lease.ts`

## Loop position
S8 Materialize and S10 Learn both emit through the outbox (e.g. a materialized revision, a Suggested PromptBundleRevision) — same transactional guarantee regardless of the pack bound at S4.

## Do
- Domain + outbox in one transaction; lease/retry/DLQ; per-aggregate ordering.
- **Shipped 2026-07-28** (`p-scheduler-tenancy` `eb830ad`, hardened `bca68f4`): the leased
  state machine `pending → leased → published | dead` with real `dead_lettered_at`
  dead-lettering (10 attempts, full-jitter backoff) lives in
  `p-scheduler-tenancy/src/infrastructure/outbox/outbox-lease.ts` — every relay claims
  through that one module; never add a second claimer over the same table (two divergent
  claimers was the pre-fix defect).
- Still spec, not shipped (cross-repo, open as of 2026-07-29): kernel event envelope,
  `consumer_inbox`, replay path. Do not claim or depend on them as existing.
- Consumers: inbox + idempotent effects; poison quarantine.
- Emit only when an active tested consumer exists for that phase.
- Keep event schemas kernel-owned and pack-neutral — a materialized-WBS-node event looks the same whether the aggregate is a `construction@1` package or a `ps_it@1` deliverable; packs subscribe, they don't redefine the envelope.

## Any-industry / generic_process@0
An `events@1`-style show WBS materialize and a construction MPXJ import both flow through the identical outbox → Valkey fan-out → inbox path; only the payload's pack-scoped fields differ.

## Do not
- Mark published before Valkey success; Socket.IO as durable SoT.
- Let a pack define its own outbox/queue instead of the shared kernel one.
