---
name: attimo-horizontal-intake
description: >-
  Industry-agnostic intake: multimodal files/prompts, industry then niche
  classification with human Accept. Use when building /intake or classify HITL.
---

# Horizontal intake + classify HITL

## Layer
Kernel — intake runs identically before any pack is known; it is the front door for all industries.

## Authority
`.context/plans/industry-agnostic-platform.md` H3–H5, L77 · Spec `.context/features/intake-classify-hitl.md`

## Loop position
S0 Observe → S1 Detect industry → S2 Detect niche → H1 Accept route. Feeds S3 Analyze/Diagnose only after H1 Accept; nothing pack-specific may fire before this gate.

## Do
1. Accept prompt + files (Excel/PDF/images/URLs + pack-native, e.g. XER/MPP/MSPDI/PMXML/PP).
2. Propose industry (NAICS/ISIC-aligned) → niche (pack-defined taxonomy) with confidence + "Why?" citation.
3. Require H1 Accept/Edit before any S3 diagnose or WBS/schedule materialization.
4. Construction schedule signatures (XER/MPP headers, NEC/YİGŞ vocabulary) → Suggest `construction@1`; still route through H1 Confirm, never auto-bind.
5. Unknown/ambiguous format → typed `INTAKE_UNSUPPORTED` + Suggested conversion path, never a silent drop (H3).

## Any-industry / generic_process@0
No matching deep pack still gets full S1–S2 classify + H1 Accept; S4 binds `generic_process@0` instead of a pack — never a waitlist-only dead end (L2). E.g. a rider + venue PDF for a live-events job classifies to niche `festival`/`conference` and lands on `generic_process@0` pending `events@1`; an uploaded RFP classifies toward professional services and can Accept straight into `generic_process@0` with no pack at all.

## Do not
- Silent industry assignment; invent niche outside the taxonomy.
- Skip H1 for "obvious" cases, including obvious-looking construction files.
- Drop unknown formats without a typed error.
- Claim pack depth (L6) for industries without a fixture-backed pack.
