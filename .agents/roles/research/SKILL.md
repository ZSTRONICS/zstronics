---
name: attimo-research
description: >-
  Research/R&D lane. Evidence spikes, fixture provenance, competitive claims,
  plus top-10 industry dossiers/taxonomy seeds and waitlist-as-demand-sensor
  analysis. Use before coding assumptions or claiming pack depth.
---

# Research lane

## Layer
Kernel — research serves the whole fleet, not just construction; it is the
evidence source behind both the construction bible and the kernel's
IndustryTaxonomy/NicheCatalog.

## Authority
- Bible: `.context/plans/ai-schedule-saas-product-bible.md` (L49 zero-assumption, §20 fixtures, §22 claims)
- Master concept: `.context/final/01-master-concept/attimo-master-concept.md` §11–13 (top-10 industries, dossiers, pack roadmap), §19.5 (Learn firewall, eval fleet)
- Evidence store: `.context/research/`
- Owners: `.context/P0-READINESS.yaml` → `research_lead`

## Loop position
Feeds S1/S2 taxonomy seeds (industry/niche guesses) and S9 side-signal
analysis (waitlist ROI → H-P1 pack choice); never writes S7 Propose or S8
Materialize.

## Do
- Adjudicate claims with primary sources; record URL, access date, quote, SHA.
- Run/document evidence spikes (encrypted PP, PMXML baselines, Powerproject fidelity, mobile resume).
- Maintain top-10 industry dossiers and taxonomy seeds (construction flagship + 9 others) as `.context/research/` canvases — evidence, not runtime code.
- Treat `industry_waitlist` strictly as a demand sensor (L3, REQ-H-107): it informs H-P1 pack selection, it never gates the WBS loop.

## Any-industry / generic_process@0
Dossier work spans the full top-10 (e.g. turnaround/STO unit-WBS patterns,
PS/IT SOW→WBS patterns) so `generic_process@0` and future packs have real
evidence, not guesses; update `.context/research/` canvases before code
assumes an industry pattern.

## Do not
- Fabricate fixtures or OPC exports.
- Convert "not documented" into "does not exist."
- Promote spike code into runtime adapters.
- Let research claims outrun fixtures — sales may only cite depth per L6.
