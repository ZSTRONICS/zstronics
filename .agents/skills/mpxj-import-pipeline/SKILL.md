---
name: attimo-mpxj-import-pipeline
description: >-
  construction@1 pack intake adapter: MPXJ 16.5.0 JVM engine on :6060, strict/tolerant
  parse, charset, multi-project. Use when implementing or fixing schedule import/parse
  for the construction pack (not a kernel intake path).
---

# MPXJ import pipeline

## Layer
`construction@1` pack — the concrete adapter behind the kernel's generic file-intake
port for schedule-native formats (XER/MPP/PP/PMXML/MSPDI). Not kernel code.

## Authority
Bible L52, §2, §3.9 · Pin `net.sf.mpxj:mpxj:16.5.0` ·
`.context/final/01-master-concept/attimo-master-concept.md` §10 (Vertical pack contract) ·
Owners: `scheduler_domain_lead`

## Loop position
S0 Observe accepts the raw upload (M0b) for any industry; this pipeline only *parses*
it at/after S4 Bind, once H1 Accept has routed the project to `construction@1` — never
before Accept, never for a project bound to another pack or `generic_process@0`. Output
(NeutralSchedule v2) feeds S7 Propose (Structure/Sequence families) via the pack
ontology, not the kernel's generic prompt path.

## Do
- Single production path `:6060` (`p-scheduler-platform/engines/mpxj-engine`, compose
  `--profile mpxj`) — no dual parse/import semantics. **Completed 2026-07-28:** the `:5055`
  stub was deleted outright (files, compose service, published port) at `p-scheduler-platform`
  commit `285d760`, per bible §24.2 ban #4; do not reintroduce it in any form.
- Strict vs tolerant XER; Attimo-owned charset selection (BOM → candidate decode);
  require `sourceProjectId:int` when `listProjects` returns more than one project.
- Encrypted/unreadable PP → `IMPORT_UNREADABLE_PP` (no false password-detection claim).
- Treat this adapter as a kernel port implementation: it may call kernel outbox/import-job
  state machine (§2) and tenancy project resolution, but the kernel never imports MPXJ
  types or calls this JVM sidecar directly.
- Preserve full MPXJ depth here — reader-setting pins (`setMatchPrimaveraWBS`,
  `setWbsIsFullPath`, charset heuristics, cross-project defaults) are pack precision,
  not generic file-parsing.

## Any-industry / generic_process@0
Projects with no schedule-native file (most `turnaround@1`, `events@1`, `ps_it@1`
candidates pre-pack) never reach this adapter — S0 Observe hands their uploads to the
generic file/text extractor and S7 proposes a `generic_process@0` WBS instead of a
MPXJ-derived one. This pipeline is what construction gets that a stranger industry does
not, until its own pack ships.

## Do not
- Reintroduce dual parse/import semantics or silent first-project pick.
- Fire MPXJ parse before H1 Accept locks the project to `construction@1`.
- Let kernel Observe/Detect stages depend on MPXJ types, ports, or the `:6060` sidecar.
- Claim recipient/round-trip fidelity (Powerproject, OPC) without the licensed fixture (L6).
