# Attimo role agents — Horizontal Work System

Each folder is a Cursor skill persona for Task / SDD dispatch, spanning the
**Horizontal Kernel**, the **`construction@1` Vertical Pack** (flagship,
construction-bible depth), and the **Back-Office control plane**
(H-SCALE-1). Bindings and human owners live in `.context/P0-READINESS.yaml`,
`.context/ALPHA-READINESS.yaml`, and `.context/H-SCALE-READINESS.yaml`.

North star: `.context/final/01-master-concept/attimo-master-concept.md`.
Product authority for construction depth: `.context/plans/ai-schedule-saas-product-bible.md`
(scoped as the pack's authority, not the whole product).

## Lanes (required)

| Agent id | Skill | Human role |
|----------|--------|------------|
| `development` | `.agents/roles/development/SKILL.md` | engineering_lead |
| `research` | `.agents/roles/research/SKILL.md` | research_lead |
| `document_control` | `.agents/roles/document-control/SKILL.md` | document_control_lead |
| `governance` | `.agents/roles/governance/SKILL.md` | governance_lead |
| `horizontal_platform` | `.agents/roles/horizontal-platform/SKILL.md` | horizontal_platform_lead |
| `platform-ops` | `.agents/roles/platform-ops/SKILL.md` | platform_ops_lead (H-SCALE-1 / BO) |

## Domain agents (§21.3)

| Agent id | Skill | Human role |
|----------|--------|------------|
| `architecture` | `.agents/roles/architecture/SKILL.md` | architecture_lead |
| `scheduler_domain` | `.agents/roles/scheduler-domain/SKILL.md` | scheduler_domain_lead |
| `identity_tenancy` | `.agents/roles/identity-tenancy/SKILL.md` | identity_tenancy_lead |
| `platform_security` | `.agents/roles/platform-security/SKILL.md` | platform_security_lead |
| `contracts` | `.agents/roles/contracts/SKILL.md` | contracts_product_lead |
| `contracts_review` | `.agents/roles/contracts-review/SKILL.md` | independent_contract_reviewer |
| `interoperability` | `.agents/roles/interoperability/SKILL.md` | interoperability_lead |
| `mobile` | `.agents/roles/mobile/SKILL.md` | mobile_lead |
| `scheduler_qa` | `.agents/roles/scheduler-qa/SKILL.md` | scheduler_qa_lead |
| `performance` | `.agents/roles/performance/SKILL.md` | performance_lead |
| `procurement` | `.agents/roles/procurement/SKILL.md` | procurement_owner |
| `web` | `.agents/roles/web/SKILL.md` | web_lead |
| `privacy` | `.agents/roles/privacy/SKILL.md` | privacy_lead |
| `hse` | `.agents/roles/hse/SKILL.md` | hse_lead |
| `hse_review` | `.agents/roles/hse-review/SKILL.md` | equipment_competent_reviewer |

`development`, `research`, `document_control`, `governance`, and
`architecture` are **kernel** lanes: industry-neutral, and equally
accountable for `generic_process@0` and any future pack. `scheduler_domain`,
`contracts`, `contracts_review`, `interoperability`, and `hse`/`hse_review`
carry **`construction@1` pack** depth — preserved in full, not diluted, and
bound only after industry/niche Accept. `platform-ops` operates the
**Back-Office / H-SCALE-1** control plane, a separate track from the
customer loop.

## Dispatch rules

1. Always read `.context/P0-READINESS.yaml` for owner + status (kernel/construction lanes) and `.context/H-SCALE-READINESS.yaml` for Back-Office lanes.
2. Always read the bible/master-concept sections cited by the skill.
3. Agents **draft and execute**; humans **approve** gates (hashes, kill-list merge, Alpha exit, `h_scale1_bo_green`).
4. Parallelize independent domain agents; serialize when they share the same files/manifest.
5. Nest feature work also loads `.agents/skills/nestjs-development/SKILL.md`.

## Real-world actors (shipped-code testing)

Product users / personas for continuous acceptance live under
`.agents/actors/README.md`. Run `.agents/actors/acceptance-suite/SKILL.md`
before each phase exit — do not confuse with engineering lanes above.
