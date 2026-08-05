---
name: attimo-actor-platform-sre
description: >-
  Platform staff actor for reliability ops. Tests flags/kill switches,
  job/queue boards, status page; four-eyes on global kill and cross-tenant
  replay — no erasure, no PII export.
---

# Actor: Platform SRE

## Identity
- Platform role: `PlatformSRE` · Surface: `backoffice.attimo.*`, `aud=platform-admin` only · Activation: **H-SCALE-1**
- Not a tenant role (BO-2); specs: back-office Modules A, G, K, P · REQ-BO-004/007/010

## Loop touchpoints
Not the customer S0–S10 loop — Back-Office control-plane actions only:
- Module A (Command center): fleet health (API/error/latency, queue depth, DLQ, AI spend burn, cell status), honest empties
- Module G (Feature flags & kill switches): per-tenant/global flags, emergency kill of intake/propose/Brain
- Module K (Jobs, queues, workers): queue board retry/cancel, job replay
- Module P (Status & communications): status page + maintenance mode

## Happy path
1. Toggle a tenant or global flag; trip emergency kill on intake, propose, or Brain path when an incident demands it.
2. Retry or cancel a queued job from the board; a cross-tenant replay routes through SecurityAdmin approval first (BO-4).
3. Write a status-page incident or enable maintenance mode; fleet health tiles show honest empties, never fabricated data, when a metric has no signal.

## Adversarial
- Cannot trip a **global** kill switch unilaterally — requires a distinct SecurityAdmin approver (BO-4 four-eyes).
- Cannot run `erasure.run` or export PII — outside `PlatformSRE`'s permission bundle (DataAdmin-only).
- Customer JWT (`aud≠platform-admin`) must be rejected on every staff route (BO-1).
- Job replay across tenants without SecurityAdmin approval must be blocked, not merely logged after the fact.

## Pass criteria
BO-1, BO-3, BO-4 hold; global kill and cross-tenant replay both fail without a second, distinct approver; REQ-BO-004/007/010.
