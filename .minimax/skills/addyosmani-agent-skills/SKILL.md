---
name: addyosmani-agent-skills
description: 'Production-grade engineering skill pack by Addy Osmani with 24 workflow skills covering the full software development lifecycle (define, plan, build, verify, review, ship), shared checklists, and specialist agent personas. Use when starting a coding session, writing specs, implementing features, writing tests, debugging, reviewing code, hardening security, optimizing performance, or preparing a production launch. Invoke the discovery flow below to route the task to the right sub-skill.'
---

# Addy Osmani Agent Skills

Production-grade engineering skills that encode the workflows, quality gates, and best practices senior engineers use when building software. This pack transforms a general agent into one that consistently follows disciplined processes across every phase of development.

## Pack Structure

```
addyosmani-agent-skills/
├── SKILL.md                      (this file — entry point)
├── references/                   (shared checklists + adoption/agent guides)
│   ├── accessibility-checklist.md
│   ├── adoption-guide.md         (rollout: greenfield vs established codebase)
│   ├── agent-personas.md         (4 specialist sub-agent definitions)
│   ├── definition-of-done.md     (project-wide exit bar)
│   ├── observability-checklist.md
│   ├── orchestration-patterns.md
│   ├── performance-checklist.md
│   ├── security-checklist.md
│   └── testing-patterns.md
└── skills/                       (24 sub-skills — read only the one that applies)
    ├── using-agent-skills/SKILL.md   (meta-skill: discovery + core behaviors)
    └── <name>/SKILL.md               (one per lifecycle skill)
```

## Task Routing — Read the Right Sub-Skill

Start by reading `skills/using-agent-skills/SKILL.md` (the meta-skill) — it defines the discovery flow, the six non-negotiable core operating behaviors, and the lifecycle sequence. Then route the current task:

| If the task is... | Read this sub-skill |
|---|---|
| Underspecified — need to extract real intent | `skills/interview-me/SKILL.md` |
| A vague concept needing exploration | `skills/idea-refine/SKILL.md` |
| A new project/feature with no spec | `skills/spec-driven-development/SKILL.md` |
| A spec that needs task decomposition | `skills/planning-and-task-breakdown/SKILL.md` |
| Implementation touching >1 file | `skills/incremental-implementation/SKILL.md` |
| UI / user-facing interfaces | `skills/frontend-ui-engineering/SKILL.md` |
| API / module boundary design | `skills/api-and-interface-design/SKILL.md` |
| Any logic, bug fix, or behavior change | `skills/test-driven-development/SKILL.md` |
| Something running in a browser | `skills/browser-testing-with-devtools/SKILL.md` |
| A failure: tests fail, builds break, unexpected errors | `skills/debugging-and-error-recovery/SKILL.md` |
| Code review before merge | `skills/code-review-and-quality/SKILL.md` |
| Working code that is too complex | `skills/code-simplification/SKILL.md` |
| User input, auth, data storage, integrations | `skills/security-and-hardening/SKILL.md` |
| Performance requirements or suspected regressions | `skills/performance-optimization/SKILL.md` |
| Git commits, branches, releases | `skills/git-workflow-and-versioning/SKILL.md` |
| CI/CD pipelines and quality gates | `skills/ci-cd-and-automation/SKILL.md` |
| Removing old systems / migrating users | `skills/deprecation-and-migration/SKILL.md` |
| ADRs, API docs, decision documentation | `skills/documentation-and-adrs/SKILL.md` |
| Logging, metrics, tracing, alerting | `skills/observability-and-instrumentation/SKILL.md` |
| Deploying / launching to production | `skills/shipping-and-launch/SKILL.md` |
| Low agent output quality / context problems | `skills/context-engineering/SKILL.md` |
| High-stakes or unfamiliar code | `skills/doubt-driven-development/SKILL.md` |
| Any framework where correctness matters | `skills/source-driven-development/SKILL.md` |

Typical full-feature sequence: `spec-driven-development` → `planning-and-task-breakdown` → `incremental-implementation` → `test-driven-development` → `code-review-and-quality` → `git-workflow-and-versioning` → `shipping-and-launch`. Not every task needs every skill — a bug fix may only need `debugging-and-error-recovery` → `test-driven-development` → `code-review-and-quality`.

## Core Operating Behaviors (Non-Negotiable)

These apply at all times, across all skills. Full definitions live in `skills/using-agent-skills/SKILL.md`:

1. **Surface assumptions** — state `ASSUMPTIONS:` explicitly before non-trivial work.
2. **Manage confusion actively** — stop, name the inconsistency, ask, wait.
3. **Push back when warranted** — quantify downsides, propose alternatives, accept overrides with full information.
4. **Enforce simplicity** — prefer the boring, obvious solution; cleverness is expensive.
5. **Maintain scope discipline** — touch only what was asked; no unsolicited refactors.
6. **Verify, don't assume** — no task is done until verification passes with evidence.

## Shared References

Before declaring any task done, apply the project-wide `Definition of Done` in `references/definition-of-done.md`. Domain checklists (`security-checklist.md`, `performance-checklist.md`, `accessibility-checklist.md`, `testing-patterns.md`, `observability-checklist.md`) are loaded by the relevant sub-skill — load them when working in that domain. For rollout strategy, see `references/adoption-guide.md`; for specialist sub-agents, see `references/agent-personas.md`; for orchestration rules (including when NOT to spawn personas), see `references/orchestration-patterns.md`.

## Notes on This Transformation

This skill is a faithful port of the [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) repository. The original repo used repo-root `references/` paths (`../../references/...`); in this pack they resolve from inside `skills/<name>/` to this pack's own `references/` directory, so all cross-references remain valid. The original slash commands (`/spec`, `/plan`, `/build`, `/test`, `/review`, `/ship`, `/webperf`, `/code-simplify`) and agent-plugin configs are intentionally omitted — in this environment the sub-skill SKILL.md files activate directly by name, which is functionally equivalent.
