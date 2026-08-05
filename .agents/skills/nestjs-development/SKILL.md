---
name: attimo-nestjs-development
description: >-
  Nest service conventions for the multi-tenant, multi-industry fleet —
  fail-closed JWT/CORS, tenant RLS context, hexagonal ports. Industry-neutral;
  packs plug in via ports, never by forking a service. Use for any Nest
  controller/module change.
---

# NestJS development

## Layer
Kernel — every Nest service (gateway, core, workers) serves all tenants across all industries; construction-specific logic must stay behind pack ports, never in controllers or guards.

## Authority
Repo `AGENTS.md` + `README.md` · `p-scheduler-workspace/governance/RULEBOOK.md` · `@p-scheduler/nest-core` · matching craft skill (`transactional-outbox`, `postgres-rls-migrations`, `gateway-bff-authz`, `cpm-engine`, …)

## Loop position
Plumbing under every S0–S10 stage's persistence/authz — Nest services carry Observe/Classify/Propose/Materialize traffic for all tenants regardless of the pack bound at S4.

## Do
1. Load repo `AGENTS.md` + `README.md`, then `p-scheduler-workspace/governance/RULEBOOK.md`.
2. Load the matching craft skill from `.agents/skills/` (outbox, RLS, gateway, CPM, …) plus existing controllers/modules in the service you edit.
3. Fail-closed JWT via `JwtTenantGuard` / `requireJwtSecret()`; fail-closed CORS via `parseCorsOrigins()`.
4. Tenant scope via CLS `TenantContext` + `withTenant` for RLS — one tenant per request, any industry.
5. Internal bootstrap routes via `InternalTokenGuard` + `secureCompare`.
6. Prefer hexagonal ports over leaking pack adapters into controllers.
7. Lean JWT only — never roles/`projectIds` (see `lean-jwt-project-authz`).
8. Verify: `pnpm typecheck && pnpm test && pnpm build` in the touched repo (`pnpm -r …` from the workspace when contracts/nest-core change), then `verification-attimo` + phase actors.

## Any-industry / generic_process@0
Nest controllers and guards carry no industry branch: a `healthcare_facilities@1` request and a `generic_process@0` request traverse the identical `JwtTenantGuard` → CLS `TenantContext` → RLS → outbox stack; only the pack module a port resolves to differs.

## Do not
- Branch controller or guard logic on industry/pack name — that belongs behind a hexagonal port.
- Bake `construction@1` assumptions (CPM, MPXJ, NEC) into gateway or core controllers.
- Skip verification before claiming a service change is done.
