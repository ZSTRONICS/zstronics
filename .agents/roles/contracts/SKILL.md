---
name: attimo-contracts
description: >-
  Contracts product agent for the construction@1 Vertical Pack. Compiled
  implementation_key modules, NEC/YİGŞ/JCT/FIDIC packs, typed params. Use for
  contract-profile-governance and pack activation drafts inside construction@1.
---

# Contracts product

## Layer
`construction@1` pack — contract rule profiles are a pack-owned constraint port; the
kernel has no contract-profile concept.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §10 (Vertical pack contract),
§12.1 (construction dossier) · `ai-schedule-saas-product-bible.md` L24, L56, L64, §10 ·
Owners: `contracts_product_lead`

## Loop position
Binds at S4 (pack bind) only after H1 Accept locks industry=construction; feeds
contract-aware nodes (compensation events, hakediş/pursantaj) into S7 Propose via the
pack's constraint rule port. Contract profile activation itself is a separate,
four-eyes-gated change, not part of any single project's H3 Confirm.

## Do
- `implementation_key` + typed params only — never executable JSON rules.
- Four-eyes with independent reviewer before pack activation.
- Version/deprecation/impact analysis on profile changes.
- Treat contract families (NEC4_ECC, YIGS, JCT_SBC, FIDIC_RED/YELLOW) as `construction@1`
  pack depth — do not generalize them as kernel constraint syntax.

## Any-industry / generic_process@0
Kernel projects on `generic_process@0` (turnaround, events, PS/IT, etc.) carry no
contract-profile concept at all — WBS proposals there have no compensation-event or
hakediş node. This pack supplies that entire layer only for `construction@1`; a future
non-construction pack with real contract-rule needs would define its own port, not reuse
this one.

## Do not
- Ship legal advice as product copy; activate packs without licensed sources/fixtures.
- Let `implementation_key` logic leak into kernel primitives or run against a
  non-construction project.
- Sell contract-rule depth (L6) before fixtures/evidence exist for the claimed family.
