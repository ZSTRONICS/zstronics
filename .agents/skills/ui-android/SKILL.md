---
name: attimo-ui-android
description: >-
  Android Material Design 3 specs for Attimo mobile (Expo/React Native when
  targeting Android). Use only when building or reviewing Android UI — not as
  default for the web SaaS. Touch ≥48dp, M3 tokens, adaptive nav by window size.
---

# UI Android (Material Design 3)

## Layer
Platform adapter — mobile. Kernel product law still applies (Assistive Minimal, never waitlist-only).

## Authority
Material Design 3 · this skill · `ui-design-system` (map M3 roles ↔ Attimo semantic tokens) · `expo-mobile-offline` when offline progress

## Scope gate (read first)

Attimo day-0 UI is **web-first**. Load this skill only when:
- The task explicitly targets Android / Expo Android, OR
- Reviewing Android-specific layout/navigation.

Do **not** apply bottom-nav / 48dp rules to the Next.js web app.

---

## Hard specs

- **Touch target:** ≥ **48×48 dp**.
- **Color:** M3 semantic roles (`primary`, `on-primary`, `surface`, `surface-container`, …); dynamic color + light/dark. Map to Attimo Tier-2; do not invent a second brand.
- **Type:** M3 scale (`display / headline / title / body / label` × L/M/S).
- **Shape:** M3 shape scale; **state layers** hover/focus/press (8%/10%/10%).
- **Elevation:** tonal + shadow per level.
- **Motion:** emphasized easing; container transform / shared-axis; honor reduced-motion.

## Adaptive layout (window size classes)

| Class | Width | Navigation |
|-------|-------|------------|
| Compact | <600dp | Bottom navigation |
| Medium | 600–839dp | Navigation rail |
| Expanded | ≥840dp / foldables / tablets | Navigation drawer + multi-pane (list-detail / supporting pane) |

## System integration

Edge-to-edge + insets, predictive back, gesture-nav safe, foldable postures, per-app language.

## Component checklist

Top/bottom app bars, FAB (+ extended), M3 buttons (filled/tonal/outlined/text/elevated), cards (interaction-only), chips, text fields, nav bar/rail/drawer, snackbars, dialogs, bottom sheets, segmented buttons — all states + a11y.

HITL confirms (Accept / Edit / Dismiss) must still obey ≤5 primary actions and Suggested-chip patterns.

## Embed instruction

> Follow Material Design 3: M3 components, semantic + dynamic color, 48dp targets, M3 type/shape/elevation, state layers, adaptive navigation by window size class. Support light/dark, reduced-motion, edge-to-edge, predictive back. Map colors to Attimo semantic tokens.

## Do not

- Rebuild web Gantt/AG Grid as native without a product decision.
- Fork Attimo confirm UX into Android-only chrome.
- Use this skill as the default for `/intake` web work.
