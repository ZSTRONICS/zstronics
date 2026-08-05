---
name: attimo-ui-design-stack
description: >-
  Orchestrator for Attimo UI work: load order, maturity notes, and wiring of
  design-system + human-centric + planning + platform + review skills. Use at
  the start of any UI feature or before deep UI layer work.
---

# UI Design Stack (orchestrator)

## Layer
Kernel — meta-skill. Does not replace craft skills; sequences them.

## Authority
`.agents/skills/ui-*/SKILL.md` · `web-assistive-minimal` · master-concept L7

## Load order (every UI task)

```
1. ui-design-system     (tokens — non-negotiable)
2. ui-human-centric     (taste — non-negotiable)
3. ui-planning          (before code — skip only pure token refactors)
4. Platform one-of:
     - ui-web           ← DEFAULT for Attimo day-0
     - ui-android       ← only Android/Expo Android tasks
     - ui-ios           ← only iOS/Expo iOS tasks
5. web-assistive-minimal when HITL /intake / confirms
6. ui-review            before claiming done
```

Combined system rule:

> Load design-system tokens and the human-centric layer as non-negotiable constraints. Plan first. Build to the target platform. Self-review against ui-review before returning code. Use only semantic/component tokens, implement all states, meet WCAG 2.2 AA, and obey Assistive Minimal + never waitlist-only.

## Also load when relevant

| Concern | Skill |
|---------|-------|
| HITL / intake | `web-assistive-minimal`, `horizontal-intake` |
| Gantt / grid | `planner-bryntum-aggrid` (after license gate) |
| EN/TR copy | `i18n-en-tr` |
| Mobile offline | `expo-mobile-offline` |
| Actor acceptance | matching `.agents/actors/*` + `playwright-actor-e2e` |

## Maturity status

See [MATURITY.md](./MATURITY.md) for what was half-baked in the source pack and how we closed it.

## Starter tokens

[../ui-design-system/tokens.w3c.json](../ui-design-system/tokens.w3c.json) — W3C DTCG-shaped light/dark maps. Treat as **draft v0**; brand kit overrides when present.

## Do not

- Load Android + iOS + Web all at once “just in case.”
- Skip `ui-review` on shipped routes.
- Start deep UI without reading this stack once.
