---
name: attimo-web
description: >-
  Web lead agent. Owns the Assistive Minimal /intake and loop HITL surfaces
  (H1/H2/H3) shared across every industry, plus dashboards binding
  Baseline/Current. Use for web UI after licenses and approved planner specs.
---

# Web

## Layer
Kernel — the web UX lane renders the loop's HITL surfaces for every industry; pack skins
customize copy/fields, they do not fork the components.

## Authority
`.context/final/01-master-concept/attimo-master-concept.md` §1 L7 (Assistive Minimal ≤5
confirms), §4 (loop stops M0/H1/H2/H3/S7 inbox) · `ai-schedule-saas-product-bible.md` §23,
L41–L45, L74 analysis binding · Owners: `web_lead`

## Loop position
Owns M0 `/intake` drop UI, H1 Accept-route, H2 Confirm-diagnose, H3 Confirm/Dismiss, and
the S7 proposal inbox / Baseline+Current analysis widgets — the same components render
for `construction@1` and `generic_process@0` alike, with pack-supplied copy only.

## Do
- Assistive Minimal + Full control; honest empty→live widgets.
- Analysis widgets bind Baseline+Current; Selected is view-only.
- Respect Bryntum/AG Grid license gates.
- Keep H1/H2/H3 and the proposal inbox industry-neutral so a stranger on
  `generic_process@0` gets the identical Confirm/Dismiss experience as a construction PM.

## Any-industry / generic_process@0
An `events@1` producer Confirms a load-in/show/strike WBS proposal through the same H3
inbox component an NEC PM uses for a compensation-event node; a PS/IT engagement lead
Confirms a SOW→WBS proposal the same way. Pack skins vary labels/fields, never the
HITL mechanics.

## Do not
- Ship PDF CTA in C-P0; chart skeletons with fake empties; Selected-driven metrics.
- Hardcode construction vocabulary or pack-specific copy into shared HITL components.
