---
name: attimo-contract-packs-uk-tr
description: >-
  construction@1 pack: compiled NEC/YİGŞ/JCT/FIDIC contract-rule modules with typed
  params and four-eyes, implementing the pack's constraint rule ports. Use when
  implementing contract-profile-governance or pack activation.
---

# Contract packs UK/TR

## Layer
`construction@1` pack — the "constraint rule ports" slice of the pack contract (master
concept §10). Contract families/editions/jurisdictions are construction-specific; the
kernel only exposes a generic `Constraint` primitive and risk-factor categories
(`regulatory`, `permit`, …) these rules populate.

## Authority
Bible L24, L56, L64, §10 ·
`.context/final/01-master-concept/attimo-master-concept.md` §10 (Vertical pack contract) ·
Owners: `contracts_product_lead` · reviewer: `independent_contract_reviewer`

## Loop position
Binds at S4 (project pins one approved, hashed `contract_rule_profile`). From there its
typed rules surface inside S7 Propose as `regulatory`/`permit`-category risk factors and
Sequence-family compensation-event/dividing-date logic, and gate their own
programme-submission workflows (NEC Clause 31/32, YİGŞ iş programı) alongside — not
instead of — the loop's own H1/H3 HITL gates.

## Do
- `implementation_key` (`none@1`, `nec4-ecc-programme@1`, `yigs-2025-09@1`, …) selects a
  compiled module; JSON carries only typed parameters validated by that module's schema
  — never executable JSON or free scripts.
- Record edition/jurisdiction/effective-date/amendment hash on every profile; author ≠
  approver; reviewer qualification + evidence + expiry on file before `approved`.
- Fixtures for NEC clocks (Clause 31.3 response/deemed-acceptance, 50.5) and YİGŞ version
  rules (2019 vs 2025-09 penalty/notice logic) exist before activation — no shared
  "normally N days" default across families/editions.
- Preserve full construction-legal precision (payment-basis branching, baseline-policy
  predicates, family-specific clocks) — this is exactly the depth the kernel must not
  generalize or borrow.

## Any-industry / generic_process@0
The kernel's `Constraint` primitive and risk-factor taxonomy are industry-agnostic; a
`defense@1` pack (MIL-STD-881F) or `healthcare_facilities@1` pack (ICRA-phased) would
plug its own constraint rule port behind the same kernel shape. `generic_process@0`
projects carry no contract profile at all — no seeded WBS, no legal timers, no clocks.

## Do not
- Ship legal advice as product copy; embed licensed contract text in prompts.
- Activate a profile without licensed primary sources, a qualified independent reviewer,
  and a passing fixture (matches `contracts-review` gate — see that skill).
- Let kernel `Constraint`/risk-factor code assume NEC/YİGŞ/JCT/FIDIC vocabulary exists.
