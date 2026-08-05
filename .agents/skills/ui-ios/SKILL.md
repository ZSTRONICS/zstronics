---
name: attimo-ui-ios
description: >-
  iOS/iPadOS Human Interface Guidelines for Attimo mobile. Use only when
  building or reviewing iOS UI — not as default for the web SaaS. Touch ≥44pt,
  Dynamic Type, SF Symbols, safe areas, native navigation.
---

# UI iOS / iPadOS (Apple HIG)

## Layer
Platform adapter — mobile. Kernel product law still applies (Assistive Minimal, never waitlist-only).

## Authority
Apple HIG · this skill · `ui-design-system` (map system colors ↔ Attimo semantic tokens) · `expo-mobile-offline` when offline progress

## Scope gate (read first)

Attimo day-0 UI is **web-first**. Load this skill only when:
- The task explicitly targets iOS / iPadOS / Expo iOS, OR
- Reviewing iOS-specific navigation/materials.

Do **not** apply tab-bar / 44pt rules as law for the Next.js web app (web uses WCAG 24px min / prefer 44).

---

## Principles

Clarity, deference (content over chrome), depth. Prefer system materials/blur, standard controls, native navigation — don't reinvent.

## Hard specs

- **Touch target:** ≥ **44×44 pt**.
- **Type:** SF Pro + **Dynamic Type** (all categories incl. accessibility); text styles (`largeTitle`, `title1–3`, `headline`, `body`, `callout`, `subhead`, `footnote`, `caption1–2`). Never hardcode font sizes.
- **Color:** semantic system colors + Dark Mode; increased-contrast. Map to Attimo Tier-2.
- **Icons:** SF Symbols, weight-matched to text.
- **Layout:** safe areas & layout margins; size classes; iPad Split View / Stage Manager; both orientations.
- **Motion & feedback:** meaningful transitions; haptics for confirm/selection; honor reduced-motion.

## Navigation patterns

Tab bar (top-level), navigation stack + swipe-back, modals & sheets (detents), context menus, swipe actions.

## Accessibility

VoiceOver labels/hints/traits, Dynamic Type (no truncation), 4.5:1 contrast, focus order, Reduce Motion/Transparency.

## Component checklist

Navigation bar, tab bar, toolbars, lists/tables, forms, sheets, alerts vs action sheets, buttons (filled/tinted/gray/plain), pickers, segmented control, search — states + a11y.

HITL confirms stay ≤5 primary actions with Suggested Accept/Edit.

## Embed instruction

> Follow Apple HIG: native controls, SF Symbols, Dynamic Type, 44pt targets, safe-area-aware layout, semantic colors for Dark Mode, haptics, standard iOS navigation. Support VoiceOver and reduced-motion. Map colors to Attimo semantic tokens.

## Do not

- Custom “web clone” chrome that fights HIG.
- Hardcode pt font sizes that break Dynamic Type.
- Use this skill as the default for `/intake` web work.
