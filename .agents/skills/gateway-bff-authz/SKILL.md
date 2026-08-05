---
name: attimo-gateway-bff-authz
description: >-
  Gateway routing, project-bound internal context, SSRM BFF, upstream /ready
  probes. Industry-neutral customer origin; separate from Back-Office
  aud=platform-admin origin. Use when adding HTTP routes or realtime tickets.
---

# Gateway BFF + authz

## Layer
Kernel — the gateway/BFF fronts every tenant-facing route for every industry. Back-Office is a separate control-plane surface (H-SCALE-1), not a gateway pack.

## Authority
Bible L25, §4.7, §6, §7 · Role: identity_tenancy + development
Back-Office separation: master concept §20 (BO-1/REQ-BO-001) · Spec `.context/features/back-office-control-plane.md`

## Loop position
Fronts S0 Observe intake and every subsequent HITL round-trip (H1–H3) — resolves membership before any downstream stage runs, regardless of the pack bound at S4.

## Do
- Resolve project membership server-side; sign ≤60s internal context.
- Proxy all browser traffic; probe upstream `/ready` (L73).
- RT: `purpose=ws` + project rooms only.
- Keep customer-origin gateway routes and Back-Office `aud=platform-admin` routes on separate origins/audiences (BO-1) — a customer JWT must fail closed (401/403) before reaching any `aud=platform-admin` route, and a staff token must never be accepted on the customer origin.

## Any-industry / generic_process@0
Gateway membership resolution and internal-context signing carry no industry branch — a `defense@1`-bound project and a `generic_process@0` project resolve membership through the identical code path; only the downstream pack module differs.

## Do not
- Trust browser project claims; tenant-wide rooms with project payloads.
- Let Back-Office traffic share an origin or audience with customer traffic, or let a customer-origin guard accept `aud=platform-admin` tokens.
