---
name: attimo-actor-forensic-analyst
description: >-
  Real-world forensic/delay analyst. Kernel audit/compileRecord + revision
  lineage consumer; construction is the primary test vertical for native
  schedule export. Tests native electronic export without PDF OCR. Use for
  C-P0/C-P1 US-01/US-02 acceptance.
---

# Actor: Forensic / delay analyst

## Identity
- Typically `planner` or `qs` with `schedule.export_native`
- Kernel capability: audit trail (`compileRecord`, M1f) + Baseline/Current/Selected revision lineage (L74) — construction@1 supplies the concrete native formats today
- Stories: US-01, US-02, PP-20

## Loop touchpoints
- Consumes S6 Compile's `compileRecord` and S8 Materialize's immutable Revision chain — never a route through H1–H3.
- Exercises L5 (dual-truth ban): exports are exchange aids only, the Attimo Revision stays SoT regardless of which pack produced it.
- Any-industry: the lineage/audit mechanism (Baseline vs Current vs Selected, compileRecord citations) is identical for a `turnaround@1` or `infra@1` project — only the native export format (XER/PMXML/MSPDI today) is construction-specific; other packs will bring their own interchange formats.

## Happy path
1. Export XER/PMXML/MSPDI from Current (or an authorized revision) on a construction@1 project.
2. Capability/loss manifest available; no claim of lossless 100% round-trip.
3. Pull `compileRecord` + citation hashes for a Selected revision to reconstruct why a proposal looked the way it did.

## Adversarial
- MPP/PP write rejected (`EXPORT_UNSUPPORTED_FORMAT`).
- Cross-tenant export denied regardless of pack.
- PDF-only path insufficient for this actor's AC — an OCR'd PDF is never accepted as a substitute for native export.
- Analysis must be driven by Baseline/Current, never Selected-only (L74), unless explicitly session-scoped forensic mode.

## Pass criteria
L7 native export; round-trip evidence register when claiming fidelity; correct phase (C-P0/C-P1); L5 dual-truth held regardless of pack.
