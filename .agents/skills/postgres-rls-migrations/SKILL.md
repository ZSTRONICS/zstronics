---
name: attimo-postgres-rls
description: >-
  Postgres migrations and RLS for Attimo services using app.current_tenant.
  Industry-neutral tenant isolation across the fleet. Use when adding tables,
  policies, or tenant isolation tests.
---

# Postgres + RLS

## Layer
Kernel — tenant RLS applies identically to every tenant's rows regardless of bound industry/pack; no pack gets a different isolation model.

## Authority
Bible §4 (Postgres schemas) · nest-core `withTenant` · one tenant key only

## Loop position
Underlies every read/write across S0–S10 and the S8 Materialize write — RLS is what makes the multi-tenant fleet safe to query regardless of the pack bound at S4.

## Do
- Migrations owned per service; RLS on every tenant-scoped table.
- Dev-stack Postgres publishes on host port **5433**, not 5432
  (`p-scheduler-platform/docker-compose.yml` maps `5433:5432`; db `p_scheduler`). A
  `localhost:5432` connection string is the exact defect that kept this project's
  migrations from ever going green — verify the port before diagnosing anything else.
- `set_config('app.current_tenant', …)` via the nest-core helper — no second key, ever (Back-Office reads use a `support_session` scoped grant, not a second tenant key — see master concept §20).
- Isolation tests: cross-tenant read/write denied; run against at least one `construction@1` tenant and one `generic_process@0` tenant to prove pack-neutrality.
- Pack-specific tables (construction `neutral_schedule`, a future `turnaround@1` unit table) still key on the same `app.current_tenant` — no pack-owned tenancy column.

## Any-industry / generic_process@0
A `generic_process@0` project's `wbs_node`/`revision` rows sit in the same RLS-protected tables as a `construction@1` project's — identical policy, identical isolation tests; only pack-specific extension tables differ.

## Do not
- In-memory SoT for in-scope entities; bypass RLS in app roles.
- Add a second tenant key or an industry-specific RLS predicate — one `app.current_tenant`, no exceptions.
