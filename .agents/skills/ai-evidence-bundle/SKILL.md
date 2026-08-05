---
name: attimo-ai-evidence-bundle
description: >-
  Claim-gated AI with authorization-filtered evidence bundles and citation
  validation — the kernel proof layer behind every Suggested output, any
  industry. Use for C-P4 ai service only.
---

# AI evidence bundle

## Layer
Kernel — every LLM claim (WBS proposal, insight, diagnose) must be backed by an evidence bundle and
citations; construction depth claims are additionally gated by L6 (fixtures required), but the bundle
mechanism itself is industry-neutral.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §5/§9 (S5 Brain, S10 Learn), §1 (L6) ·
Bible L67, F14 · Actor: ai-analyst

## Loop position
Sits under S5 Brain (RetrievalBundle) and S6 Compile (`compileRecord` hashes prompt+bundle): every
S7 Propose or Insight output must trace back to a persisted bundle+prompt hash, for any pack or
`generic_process@0`.

## Do
- Bundle ⊆ authorized Baseline+Current data + `rolesEtag` — never unfiltered org data.
- Citations must be a subset of bundle IDs; persist prompt/bundle hashes (`compileRecord`).
- Unconfigured → typed error, no placeholder prose — this applies equally to a construction insight
  and a `generic_process@0` PS/IT WBS narrative.

## Any-industry / generic_process@0
A turnaround "why this job package" insight and a construction "why this float risk" insight both
resolve through the same bundle→citation→hash chain; L6 only gates the *sales claim* of depth
(fixture-backed packs), not whether the evidence-bundle discipline applies.

## Do not
- Allow LLM direct DB access.
- Default analysis to Selected revision, or let any pack claim depth without fixture-backed evidence
  (L6).
