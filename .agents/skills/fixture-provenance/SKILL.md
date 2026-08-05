---
name: attimo-fixture-provenance
description: >-
  construction@1 pack fixtures: golden XER/MPP/PP/PMXML schedule fixtures with license,
  SHA, tool version, expected warnings. Use when adding schedule-format test fixtures or
  spike evidence for the pack.
---

# Fixture provenance

## Layer
`construction@1` pack — evidence store for the pack's format/CPM/contract-rule claims.
Not a kernel artifact; a generic-process project has no equivalent fixture set.

## Authority
Bible §20, L50, L6 ·
`.context/final/01-master-concept/attimo-master-concept.md` §1 L6 (sales depth gate) ·
Owners: `scheduler_qa_lead` / `interoperability_lead` / `research_lead`

## Loop position
Not a runtime S0–S10 stop — it gates what the loop is *allowed to claim*. These fixtures
back: MPXJ/NeutralSchedule format coverage behind S0/S4 import; the CPM oracle diffs
inside S7 Propose → Sequence (§9.1 conformance); and the L6 rule that sales may claim
pack depth only where a fixture exists. No `construction@1` depth claim ships without a
manifest entry here.

## Do
- Record origin, tool version, permission to store, anonymization, SHA-256, expected
  outputs/warnings for every XER/MPP/PP/PMXML/MSPDI fixture (§20).
- Encrypted/protected PP fixtures come from licensed Powerproject access only; no
  fabricated OPC exports — OPC stays evidence-gated until a controlled tenant/trial exists.
- Golden CPM fixtures cover every §9.1 progress/lag/constraint/calendar/DST mode against
  controlled P6/MSP outputs; keep provenance/loss manifests alongside them.
- Ingest adversarial suite (`ING-A01`..`ING-A12`) and `AUTHZ-P01..P06`/`OPS-P01..P08`
  stay construction-precise — do not generalize their IDs into kernel test names.

## Any-industry / generic_process@0
`generic_process@0` and undeep packs make no fixture-backed depth claim at all — their
honest sales position is "structured work + AI proposals + human Confirm," never a named
conformance percentage. This manifest is what lets `construction@1` say more than that.

## Do not
- Use fixtures as runtime mock SoT for real users/projects.
- Let an unfixtured format/contract claim (e.g. native `.mpp`/`.pp` write, OPC) ship as
  marketing copy — L7/L43 empty-honesty and L6 fixture-gating both block it.
- Convert "not documented" into "does not exist" for a competitor/format claim.
