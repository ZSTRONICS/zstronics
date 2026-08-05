# Attimo project skills catalog

Skill inventory for the Attimo **Horizontal Work System**: an industry-agnostic kernel
(intake/classify HITL, Company Brain, loop engineering, universal WBS/schedule
primitives) plus **Vertical Packs**. Construction is the flagship pack —
`construction@1` — not the whole product; the universal day-0 path for every other
industry is `generic_process@0`. Load the **craft skill** for the technical work, the
**role** for ownership, and the **actor** for acceptance.

| Layer | Path | Purpose |
|-------|------|---------|
| Craft / implementation | `.agents/skills/` | How to build a domain correctly |
| Engineering lanes & domains | `.agents/roles/` | Who owns the work |
| Real-world users | `.agents/actors/` | How to test shipped UX/RBAC |
| Product authority (kernel) | `.context/final/01-master-concept/attimo-master-concept.md` | What the horizontal Work System is |
| Pack authority (`construction@1`) | `.context/plans/ai-schedule-saas-product-bible.md` | Construction pack depth — CPM/MPXJ/NEC/YİGŞ |
| Readiness | `.context/P0-READINESS.yaml` | Owners + dispatch |

Also use installed Superpowers per `p-scheduler-workspace/governance/SUPERPOWERS-SKILL-MAP.md`
(brainstorm → plan → TDD → verify → review).

---

## Craft skills (this folder)

### Governance & delivery
| Skill | Use when |
|-------|----------|
| `.agents/skills/sdd-feature-spec/SKILL.md` | Writing/approving `.context/features/*.md` — kernel, pack, or Back-Office |
| `.agents/skills/change-manifest/SKILL.md` | Cross-repo vertical + activation/rollback, incl. pack activation & Back-Office flags |
| `.agents/skills/kill-list-integrity/SKILL.md` | First PR: stubs, TODOs, lying `/ready` — kernel and every pack |
| `.agents/skills/polyrepo-coordination/SKILL.md` | Multi-repo PR ordering, kernel contracts before pack adapters |
| `.agents/skills/verification-attimo/SKILL.md` | Phase/feature DoD + actor suite before done, correct phase names |

### Platform & Nest
| Skill | Use when |
|-------|----------|
| `.agents/skills/nestjs-development/SKILL.md` | Any Nest service (existing) |
| `.agents/skills/postgres-rls-migrations/SKILL.md` | Schema, RLS, `app.current_tenant` |
| `.agents/skills/transactional-outbox/SKILL.md` | Events, DLQ, replay, Valkey fan-out |
| `.agents/skills/gateway-bff-authz/SKILL.md` | Gateway proxies, project context, SSRM BFF |
| `.agents/skills/lean-jwt-project-authz/SKILL.md` | JwtClaims freeze, memberships, engagements |

### Schedule core (`construction@1` pack)
| Skill | Use when |
|-------|----------|
| `.agents/skills/mpxj-import-pipeline/SKILL.md` | JVM `:6060`, parse modes, charset |
| `.agents/skills/neutralschedule-v2/SKILL.md` | Field map, provenance, loss manifest |
| `.agents/skills/cpm-engine/SKILL.md` | Attimo TS CPM, DOC-02, Baseline/Current |
| `.agents/skills/schedule-roles-responsibility/SKILL.md` | L74 pointers + L75 WBS/engagement assign |
| `.agents/skills/fixture-provenance/SKILL.md` | Golden XER/MPP/PP manifests |

### Collaboration & documents
| Skill | Use when |
|-------|----------|
| `.agents/skills/documents-quarantine/SKILL.md` | Presign, ClamAV, release, immutable objects |
| `.agents/skills/mattermost-channels/SKILL.md` | Leaf/lazy channels, shards, degraded mode |
| `.agents/skills/teams-engagements/SKILL.md` | Internal/external teams, one-off subcontractors |

### Web, mobile, UX
| Skill | Use when |
|-------|----------|
| `.agents/skills/ui-design-stack/SKILL.md` | **Start here for UI** — load order + maturity notes |
| `.agents/skills/ui-design-system/SKILL.md` | 3-tier tokens; never hardcode hex/px |
| `.agents/skills/ui-human-centric/SKILL.md` | Anti-AI-look; load with every UI task |
| `.agents/skills/ui-planning/SKILL.md` | Pre-code UX plan (6-part + HITL checklist) |
| `.agents/skills/ui-web/SKILL.md` | Default platform — responsive web / CWV / WCAG |
| `.agents/skills/ui-android/SKILL.md` | Android M3 only (not default for web) |
| `.agents/skills/ui-ios/SKILL.md` | iOS HIG only (not default for web) |
| `.agents/skills/ui-review/SKILL.md` | Heuristic + WCAG + Attimo product-law audit |
| `.agents/skills/web-assistive-minimal/SKILL.md` | Assistive Minimal + Full control UI |
| `.agents/skills/planner-bryntum-aggrid/SKILL.md` | Gantt/grid after license gate |
| `.agents/skills/i18n-en-tr/SKILL.md` | EN/TR copy, calendars, charset UX |
| `.agents/skills/expo-mobile-offline/SKILL.md` | Mobile progress, resume upload |
| `.agents/skills/playwright-actor-e2e/SKILL.md` | Browser e2e driven by actor skills |
| `.agents/skills/e2e-fleet/SKILL.md` | Polyrepo fleet-e2e / compose |

### Kernel loop & Vertical Pack contract
| Skill | Use when |
|-------|----------|
| `.agents/skills/horizontal-intake/SKILL.md` | Industry/niche classify HITL (any industry) |
| `.agents/skills/company-brain/SKILL.md` | Workspace Company Brain RAG + brand |
| `.agents/skills/loop-engineering/SKILL.md` | Dynamic WBS/schedule/playbook loop |
| `.agents/skills/vertical-pack/SKILL.md` | Pack packaging (`construction@1` + future packs) |

### Construction pack depth & enrichment
| Skill | Use when |
|-------|----------|
| `.agents/skills/contract-packs-uk-tr/SKILL.md` | NEC/YİGŞ compiled modules |
| `.agents/skills/weather-geo-enrichment/SKILL.md` | Weather/HSE/geo calendars |
| `.agents/skills/share-portal-redaction/SKILL.md` | External share EP-01 |
| `.agents/skills/ai-evidence-bundle/SKILL.md` | Claim-gated AI + citations |
| `.agents/skills/capacity-benchmark/SKILL.md` | Harness, caps, p95 budgets |
| `.agents/skills/evidence-spike/SKILL.md` | Disposable spikes before product claims |

---

## Default load order (feature)

1. `superpowers` brainstorm/plan/TDD (workspace map)
2. `sdd-feature-spec` → approve in the phase's `*-READINESS.yaml`
3. Matching **craft** skill(s) + `nestjs-development` if Nest
4. Matching **role** skill for ownership constraints
5. Implement with `change-manifest` + `polyrepo-coordination`
6. `verification-attimo` + phase **actors** / `acceptance-suite`

## Phase → craft skills (minimum)

| Phase | Craft skills |
|-------|----------------|
| Phase Alpha → H-P0b (kernel loop) | horizontal-intake, company-brain, loop-engineering, vertical-pack, sdd-feature-spec |
| C-P0.0 (`construction@1` bible gates) | sdd-feature-spec, change-manifest, kill-list-integrity, evidence-spike, fixture-provenance |
| C-P0 (`construction@1` product slices) | nestjs-development, postgres-rls, outbox, gateway-bff, lean-jwt, mpxj, neutralschedule, cpm, schedule-roles-responsibility, documents-quarantine, mattermost, teams-engagements, web-assistive-minimal, e2e-fleet |
| C-P1 (NEC/YİGŞ, PDF, AG Grid) | contract-packs-uk-tr, planner-bryntum-aggrid, i18n-en-tr, capacity-benchmark |
| C-P2 (site/trade, mobile, weather) | expo-mobile-offline, weather-geo-enrichment, playwright-actor-e2e |
| C-P3 (QS/HSE/share, FIDIC/JCT) | share-portal-redaction, contract-packs (JCT/FIDIC/hakediş) |
| C-P4 (deeper AI, billing/SSO) | ai-evidence-bundle |

H-SCALE-1 (Back-Office control plane) runs in parallel to H-P0b — see
`.agents/roles/platform-ops/SKILL.md` and the platform staff actors under
`.agents/actors/README.md`; it has no dedicated row here because its wiring lives
under roles/actors, not craft skills. H-P1 (first deep non-construction pack) reuses
this same table shape once its spec ships — no new process per industry.
