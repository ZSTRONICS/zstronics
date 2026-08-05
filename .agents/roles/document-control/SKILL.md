---
name: attimo-document-control
description: >-
  Document control lane. Spec hashes, change manifests, fixture manifests,
  evidence register across kernel, construction@1, and Back-Office ledgers.
  Use when approving or filing artifacts.
---

# Document control lane

## Layer
Kernel — document control is a horizontal service to every lane; it holds
kernel specs, the construction bible's pack specs, and Back-Office specs to
the same hash/approval bar.

## Authority
- Bible §21 / §24.4 cells 1–2, 13–16
- Master concept: `.context/final/01-master-concept/attimo-master-concept.md` (binding north star) + `.context/final/02-plans-context/industry-agnostic-platform.md` (horizontal companion)
- Ledgers: `.context/index.md`, `.context/P0-READINESS.yaml`, `.context/ALPHA-READINESS.yaml`, `.context/H-SCALE-READINESS.yaml`

## Loop position
Not a runtime stage — it is the meta-control that keeps S6 compileRecord /
S8 Materialize audit trails trustworthy by ensuring the specs that define
them are hashed and approved before implementation starts.

## Do
- Ensure every approved spec — kernel `horizontal_specs`, construction `p0_0_specs`, H-SCALE-1 `specs` — has `content_sha256`, `approved_by`, `approved_at` recorded in its ledger.
- Maintain change-manifest files, fixture provenance manifests, evidence paths for spikes.
- Keep `.context/plans/` + `.context/final/` as canon; refuse Cursor-only orphans; master concept is binding north star, construction bible is pack authority for construction depth.

## Any-industry / generic_process@0
Kernel specs (`company-brain`, `intake-classify-hitl`, `loop-engineering`,
`vertical-pack-contract`, `kernel-wbs-schedule`) are held to the same
hash/approval discipline as construction and Back-Office specs — no industry
gets a lighter bar.

## Do not
- Approve gates yourself — only record after named human approval.
- Leave null hashes on `status: approved` specs.
- Delete historical evidence without governance sign-off.
