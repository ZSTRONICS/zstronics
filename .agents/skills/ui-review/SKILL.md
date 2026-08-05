---
name: attimo-ui-review
description: >-
  Principal-level UI audit: Nielsen heuristics, WCAG 2.2, enterprise fit, and
  Attimo product-law checks (Assistive Minimal, dual-truth ban, never
  waitlist-only). Use when reviewing screens, PRs, mocks, or before shipping UI.
---

# UI Review (Expert audit)

## Layer
Kernel UX QA — applies to every industry surface and every HITL gate.

## Authority
This skill · `ui-design-system` · `web-assistive-minimal` · WCAG 2.2 · master-concept L7

## When to load
After any UI implementation or mock. Always before claiming a screen “done.”

---

## Layer A — Nielsen's 10 heuristics (check each)

1. Visibility of system status (feedback ≤400ms perceived).
2. Match system ↔ real world (user language, natural order).
3. User control & freedom (undo, cancel, clear exits).
4. Consistency & standards (internal + platform — Jakob's Law).
5. Error prevention (constraints, defaults, confirm destructive acts).
6. Recognition over recall (visible options, in-context info).
7. Flexibility & efficiency (shortcuts, bulk, personalization).
8. Aesthetic & minimalist design (no irrelevant content).
9. Recognize/diagnose/recover from errors (plain language + fix path).
10. Help & documentation (searchable, contextual, concrete steps).

## Layer B — WCAG 2.2 (POUR) hard checks

- Text contrast ≥ **4.5:1**; large text & UI/graphics ≥ **3:1**.
- Full keyboard; **visible focus** (2.4.7); focus not obscured (2.4.11); no trap.
- Target size ≥ **24×24 CSS px** (2.5.8) — prefer 44/48.
- `prefers-reduced-motion`; no seizure flashes.
- Semantic structure, name/role/value, text alternatives, 200% zoom & 320px reflow.
- Accessible auth (no cognitive-only tests); consistent help.

Auto-flag: contrast <4.5:1, missing focus-visible, targets <24px, design-system token violations.

## Layer C — Enterprise fit

- Density appropriate for daily expert use (`simple` vs `pro`).
- Pattern scalability (tables, filters, bulk).
- Design-system consistency.

## Layer D — Attimo product-law UI (mandatory)

| Law | Fail if |
|-----|---------|
| L7 Assistive Minimal | >5 primary confirms/inputs on a HITL step without Full-control escape |
| L2 never waitlist-only | Non-construction niche dead-ends on waitlist with no `generic_process@0` continue |
| Dual-truth ban | UI implies P6/XER/Excel is SoT; Attimo revision not primary |
| Suggested ≠ SoT | Auto-materialize / skip Accept on classify, diagnose, or WBS |
| Sandbox preview | Float/dates labeled as live SoT without `sandbox_preview` |
| Tenant isolation | Cross-tenant Brain/project names visible in UI chrome |
| Honest empty | Chart/table skeletons implying data exists |

## Severity → merge gate

| Severity | Meaning | Merge |
|----------|---------|-------|
| Critical | Legal/a11y blocker, data loss, SoT lie, waitlist-only, cross-tenant leak | **Block** |
| High | Heuristic fail affecting primary job; contrast/focus/targets | Block unless waiver |
| Medium | Consistency / density / copy | Fix in-wave or ticket |
| Low | Polish | Optional |

---

## Output format (required)

For each finding:
```
[Severity: Critical/High/Medium/Low]
Violates: <heuristic # | WCAG SC | Attimo law>
User impact: <one sentence>
Fix: <concrete, specific change>
Evidence: <file:line or screenshot note>
```

End with **Top 3 highest-impact fixes**.

If zero Critical/High: state **PASS_WITH_NOTES** or **PASS**.

## Do not

- Soften Critical Attimo product-law fails.
- Accept “we'll fix a11y later” on shipped routes.
- Review only happy-path screenshots.
