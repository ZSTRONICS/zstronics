---
name: attimo-documents-quarantine
description: >-
  Immutable document upload: quarantine, ClamAV, release, checksums — the
  kernel gate for any-industry evidence and Company Brain source ingestion.
  Use when implementing the documents service or import/Brain document gates.
---

# Documents quarantine

## Layer
Kernel — every industry's evidence (XER, RFP PDF, rider, punch list, FGI standard) enters through
this same presign/scan/release pipeline before it becomes an `EvidenceArtifact` or a Company Brain
source.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §4 (M0/M1 markers), §9 (Company Brain) ·
Bible L65, §4.3, §6 Documents · OPS restore checks

## Loop position
S0 Observe (intake file well) and Brain seeding (§9 `M0c` org docs) both terminate here: no bytes
reach `NormalizedIntake`, a pack adapter, or `company_brain_sources` until `document.released` exists.

## Do
- Presign → quarantine commit → scan fail-closed → server-side release copy.
- Import only `document.released` version IDs; Brain ingestion reads the same released version.
- Verify size/SHA/object version on complete, for every industry's file shapes — a TA punch list,
  an RFP PDF, an events rider, a construction XER are all just bytes to this gate.
- Fail-closed on scan timeout/error: treat as still quarantined, never as released.

## Any-industry / generic_process@0
Kernel: a `turnaround@1` punch list, a PS/IT RFP, an events rider, or a construction XER/MPP all pass
through identical presign → quarantine → ClamAV → release steps; the gate has no industry branches.
Pack adapters (MPXJ, etc.) and Brain chunking only ever read post-release bytes.

## Do not
- Presign success without a durable row; import or embed unscanned bytes.
- Let a pack's file-format assumptions (e.g. construction XER signatures) skip or shortcut the scan.
