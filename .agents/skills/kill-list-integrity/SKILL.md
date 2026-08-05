---
name: attimo-kill-list-integrity
description: >-
  Removes scaffold fake-success debt per bible §24.7. Use for the first code PR
  after C-P0.0 specs, for any new pack's first PR, and whenever integrity scans fail.
---

# Kill-list integrity

## Layer
Kernel governance/delivery skill — the integrity covenant (no stubs/TODOs/lying
`/ready`) binds kernel services and every Vertical Pack's first PR equally.
`construction@1` is where the existing debt lives; the same gate applies to
any future pack (`turnaround@1`/`infra@1`/`healthcare_facilities@1` at H-P1)
before its first propose/materialize code ships.

## Authority
Bible L46–L52, L73, §24.7 · Role: development + governance

## Status of the original §24.7 debt (as of 2026-07-29)
Authority: `.context/research/gate3-kill-list-audit-2026-07-27.md` (live document; latest
re-score 16 done · 2 partial · 0 open over 18 cells — but `open: 0` is not "all checked":
9 `done` cells carry 07-27 evidence only, and §24.2 bans #3/#5–#9 were never enumerated).

Resolved — completed, not dropped:
- `StubMpxjImportAdapter` — deleted; its successor `FailClosedMpxjImportAdapter` was
  also removed with the ingest collapse (`p-scheduler-scheduler` `c8880c0`, 2026-07-28).
- `:5055` sidecar — deleted outright 2026-07-28 (`p-scheduler-platform` `285d760`):
  image, compose service and published port all gone; `git grep 5055` → zero hits.
- in-memory snapshot/WBS/conversations ready Set — removed 2026-07-27 (07-27 evidence
  only; never re-examined since).
- Lying `/ready` / gateway probing `/health`; hardcoded AI briefing; JWT
  roles/`projectIds` — fail-closed / lean since 2026-07-27.
- Durable documents quarantine row — closed 2026-07-29 at `p-scheduler-documents`
  `75fe99f`, the hard way: the first landing (`5f8b268`) was scored `partial` on two
  Criticals (a release CHECK failing open on unscanned rows; an order-coupled test hiding
  it), fixed, and re-reviewed by differential mutation.

Still open or partial:
- Outbox: real leased state machine + terminal `dead` DLQ landed 2026-07-28
  (`p-scheduler-tenancy` `eb830ad`, hardened `bca68f4`); stays `partial` — kernel event
  envelope and `consumer_inbox` are cross-repo and absent.
- Dual parse/import: three ingest routes now enter one validated pipeline, but
  NeutralSchedule v2 is not the persisted shape — `partial`.
- The kill-list PR itself: manifest stays `draft`, no merge evidence. The §24.2 ban #1
  (TODO-debt) instance set was verified empty 2026-07-29 (`p-scheduler-gateway` `c1002ec`
  cleared the last hits), but the merge-blocker condition is not established — bans
  #3/#5–#9 have never been enumerated.

## Do
- Fail closed when deps missing; CI scans for TODO/Stub/faker on every repo, kernel or pack.
- Only this PR before product verticals — kernel loop features or pack slices.
- A new pack's first PR (e.g. H-P1 turnaround@1 adapters) passes the identical scan before
  any propose/materialize path goes live — no "pack MVP" exemption from L46/L47/L52.

## Any-industry / generic_process@0
A stub `generic_process@0` WBS-materialize route is banned exactly like
`StubMpxjImportAdapter` — fail closed, never fake-success, whether the stranger path
being tested is turnaround, events, or PS/IT.

## Do not
- Rename stubs; leave dual parse/import paths.
- Grant a pack "coming soon" UI on the strength of a stub adapter.
- Treat a new pack's classify/propose route as exempt from the same anti-stub CI scans
  that gate kernel and `construction@1`.
