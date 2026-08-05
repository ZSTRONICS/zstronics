---
name: attimo-cpm-engine
description: >-
  construction@1 pack CPM: Attimo TypeScript CPM core per §9.1 and DOC-02, plugged
  behind the kernel's generic schedule/dependency contract. Use when replacing scaffold
  cpm.ts or changing schedule calculation semantics.
---

# CPM engine

## Layer
`construction@1` pack — the real deterministic calculator behind the kernel's generic
schedule-dependency contract (`Dependency`/`Constraint` primitives, L76). Not kernel code.

## Authority
Bible L60, L70, L71, L74, §9.1 · `Scheduler/docs/02-scheduling-engine-design.md` (DOC-02) ·
`.context/final/01-master-concept/attimo-master-concept.md` §5 (Sequence propose family) ·
Owners: `scheduler_domain_lead`

## Loop position
Runs inside S7 Propose → **Sequence** family (deps+dates), always after the WBS Structure
family is Accepted, and again at S8 Materialize where every persisted revision's
`cpm_results` are computed authoritatively. The kernel only defines the generic
dependency/constraint shape any pack can populate; `construction@1` is the pack that
plugs a full deterministic critical-path calculator behind that shape — MPXJ
`PrimaveraScheduler`/`MicrosoftScheduler` are differential test oracles only (L70), never
the production authority.

## Do
- First: sync DOC-02 ↔ §9.1 in the same PR as the `cpm-conformance` spec — never invent
  a third semantics set in code.
- Canonical constraint enum (`must_start_on`, `must_finish_on`, …) plus 1:1 UI/DOC-02
  aliases; integer working-minutes timebase over IANA half-open intervals.
- Schedule % Complete from the **Baseline** pointer; live CPM/lookahead from the
  **Current** pointer (L74/L71); Selected never drives calculation.
- Keep DCMA-grade precision here — retained_logic/progress_override/actual_dates modes,
  longest-path + total-float dual tracking, DST/calendar fixtures — this is construction
  depth the kernel does not (and should not) generalize.

## Any-industry / generic_process@0
`generic_process@0` and undeep packs (e.g. `turnaround@1` pre-pack) order tasks by simple
Accepted dependencies/dates with no critical-path engine behind them — no float, no
DCMA, no Baseline/Current recompute semantics. `construction@1` is what upgrades that
generic dependency contract into a real CPM; a future pack (e.g. `infra@1`) could plug
its own calculator behind the same kernel shape without touching this one.

## Do not
- Ship a Sunday-only demo calendar, silently drop relationship cycles, or reuse scaffold
  `cpm.ts` EVM shortcuts (`perf`/`pv`/`bud`) on any contract/payment/dashboard widget.
- Let the kernel's dependency/constraint contract absorb CPM-specific fields (float mode,
  driving-predecessor, DCMA population) — those stay in this pack's `cpm_results` shape.
- Claim MPXJ-scheduler parity without a named, evidence-backed compatibility rule (§9.1).
