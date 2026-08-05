---
name: attimo-weather-geo-enrichment
description: >-
  construction@1 pack: weather curtains, HSE rule profiles, geo/public holiday
  calendars. Use for C-P2 weather and geo-risk services after provider/HSE evidence gates.
---

# Weather + geo enrichment

## Layer
`construction@1` pack — populates the kernel's generic `Calendar` primitive (curtain
overlay, non-work exceptions) and `weather`-category risk factors with construction-site
evidence. The kernel has no native weather/HSE/geo concept.

## Authority
Bible §8, F09 (spec `weather-enrichment`) · L76 (kernel `Calendar` primitive) ·
Owners: `hse_lead` · contributing: `privacy_lead` / `research_lead` · evidence-gated
MGM/Met Office access

## Loop position
Feeds S7 Propose as `weather`-category risk factors (curtain badges, lookahead
`can=false` per §9.2) and, on user Accept, writes kernel `Calendar` exceptions —
`calendar_nonwork` mode requires its own mini propose/accept (`weather/what-if` →
`CalendarRevision`) alongside, not instead of, H1–H3. Advisory-only until an HSE-approved
`weather_rule_profile` exists; no kernel stage may treat a forecast as a hard stop.

## Do
- Keep forecasts `advisory_only` / `hardStopEligible=false` until a versioned,
  HSE-approved `weather_rule_profile` (source, units, averaging, approver) exists.
- Store provider provenance hashes (retrieval time, source/license, raw payload) for
  every weather/geo/holiday row; distinguish operational forecast from contractual
  claims evidence (NEC 1-in-10 assessment vs Tomorrow.io operational feed).
- TR holidays: Law 2429 text + Diyanet year table, actual non-working windows (13:00
  starts) in project timezone; UK: gov.uk bank-holidays feed by `region_code`.
- Preserve AFAD seismic-as-metadata distinction — hazard data is not automatic downtime.

## Any-industry / generic_process@0
Kernel `Calendar` is industry-agnostic (L76); a `turnaround@1` outage-window calendar or
an `events@1` load-in/show/strike calendar populates the same primitive with its own
exception source (vendor lag, venue hours) — no weather/HSE concept required. Until those
packs ship, non-construction projects get plain working-day calendars with no curtains.

## Do not
- Ship a generic automatic hard-stop threshold, or invent crane/concrete/earthwork
  numbers not sourced from an approved profile.
- Activate Turkish claims corroboration (MGM) without verified access/licensing evidence
  — remove the claim rather than simulate it from another provider.
- Let kernel Calendar code assume weather/HSE/geo fields exist for every project.
