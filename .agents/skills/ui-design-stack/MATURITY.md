# UI skills maturity analysis

Source pack: production-ready 7-file enterprise UI skill set (design-system → human-centric).
Date: 2026-07-29. Status after Attimo bake-in: **usable for web day-0**; mobile deferred.

## Verdict

The original pack was strong on **structure and embed rules**, weak on **concrete values**, **product-law coupling**, **severity priority**, and **conflict with Attimo brand / Assistive Minimal**. We matured in-repo under `.agents/skills/ui-*` rather than pasting verbatim.

---

## Per-skill gaps → remediations

| Skill | Half-baked / immature | What we added |
|-------|----------------------|---------------|
| **00 Design system** | Named tiers but no real hex/light-dark maps; no density, z-index, focus, status (Suggested/Accept); generic enterprise blue; silent conflict with Attimo anti-slop + “no cards in hero” | `tokens.w3c.json` draft; density/z/focus/status semantics; brand-wins + anti-slop; Attimo craft skill shape |
| **01 UI review** | Good heuristics/WCAG; no merge gates; no Attimo laws (L7, waitlist, dual-truth, tenant leak) | Layer D product-law; severity→block; evidence field; PASS language |
| **02 Planning** | Solid 6-part plan; missing HITL H1–H3, riskFactors, density, lean JWT | Attimo loop + enterprise checklists |
| **03 Android** | Correct M3; dangerous if applied to web by default | **Scope gate**: web-first; only Android tasks |
| **04 iOS** | Correct HIG; same web-bleed risk | **Scope gate**: web-first; only iOS tasks |
| **05 Web** | Solid CWV/a11y; thin on Attimo composition + Assistive Minimal + Gate4 grids | Composition rules; density; Bryntum/AG Grid note; link to `web-assistive-minimal` |
| **06 Human-centric** | Good taste layer; didn’t name Attimo banned clusters or product-law empty states | Explicit anti-pattern table + Attimo craft |

## Cross-cutting maturity still open (not blockers for UI start)

1. **Brand kit binding** — `tokens.w3c.json` uses neutral enterprise placeholders until official Attimo palette is locked in `attimo-design` / Company Brain brand.
2. **Component gallery** — no Storybook/contract suite yet; 9-state checklist is policy, not automated.
3. **React + Tailwind template** — optional next artifact (user option b).
4. **Native mobile** — Expo skill exists separately; M3/HIG skills are adapters, not a mobile roadmap.
5. **Conflict resolution order** — if `attimo-design` and Tier-1 primitives disagree, **brand kit wins**; document in PR.

## Recommended wiring (agents)

```
ui-design-stack
  → ui-design-system + ui-human-centric
  → ui-planning
  → ui-web (+ web-assistive-minimal for HITL)
  → ui-review
```

## Conflict notes (original pack vs Attimo)

| Original guidance | Attimo law / user rule | Resolution |
|-------------------|------------------------|------------|
| Enterprise card surfaces | Cards only for interaction; no hero cards | Prefer no-card; document in design-system |
| Dark mode as peer default | Planners work light-first | Support dark; default light |
| Generic blue primitive brand | Anti purple/cream AI look + real brand | Brand kit overrides primitives |
| Mobile skills co-equal | Web day-0 | Scope gates on Android/iOS |
| Generic SaaS confirms | ≤5 confirms, Suggested Accept | Always load `web-assistive-minimal` on HITL |

## Next options (product choice)

- **(a)** Expand `tokens.w3c.json` to full Attimo brand once palette is sponsor-locked.
- **(b)** Ship a React + Tailwind component template that already obeys 00 + 06 + Assistive Minimal.
