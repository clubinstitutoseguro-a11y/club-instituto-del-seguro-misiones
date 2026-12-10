# Adoption Guide

How to roll out this skill pack depending on the codebase state. Choose one of two paths: full lifecycle from day one (greenfield), or an incremental verification-first rollout (established codebase).

## Path A: Greenfield — Full Lifecycle from Day One

Adopt the complete command set at the start and let the pack shape every phase:

| Phase | Command / Skill |
|-------|-----------------|
| 1. Define | `/spec` (spec-driven-development), interview-me for underspecified asks |
| 2. Plan | `/plan` (planning-and-task-breakdown) |
| 3. Build | `/build` (incremental-implementation), source-driven-development for framework correctness |
| 4. Verify | `/test` (test-driven-development) |
| 5. Review | `/review` (code-review-and-quality), code-simplification |
| 6. Ship | `/ship` (shipping-and-launch), git-workflow-and-versioning |

The workflow enforces `ASSUMPTIONS:` blocks, surface-confusion rules, and anti-rationalization gates at every step. Not every task traverses every skill — a bug fix typically needs only `debugging-and-error-recovery` → `test-driven-development` → `code-review-and-quality`.

## Path B: Established Codebase — Verification-First Rollout

Do not refactor an existing codebase through the pack. Start with the skills that provide the fastest safety payoff:

1. **First:** `code-review-and-quality` and `test-driven-development` — immediate quality gates without touching existing architecture.
2. **Second:** `git-workflow-and-versioning` and `ci-cd-and-automation` — structural hygiene around every change.
3. **Then, selectively:** `spec-driven-development` for new features, `security-and-hardening` when touching auth/data, `performance-optimization` when requirements exist or regressions are suspected.

Simplify existing code only via `code-simplification` (Chesterton's Fence: understand before changing) and migrate via `deprecation-and-migration` — never as a side effect of unrelated tasks.

## Integration Notes

- Skills activate automatically based on task type (UI work → `frontend-ui-engineering`, API design → `api-and-interface-design`). The `using-agent-skills` meta-skill governs discovery.
- When in doubt, start with a spec. Non-trivial tasks without a spec begin with `spec-driven-development`.
- Multiple skills can apply in sequence to a single feature; the lifecycle order in `using-agent-skills` is the reference sequence.
