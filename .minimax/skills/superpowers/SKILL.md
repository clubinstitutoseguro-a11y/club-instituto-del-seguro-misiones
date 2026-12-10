---
name: superpowers
description: 'Superpowers is a complete software development methodology for coding agents, providing a library of 14 composable skills covering TDD, systematic debugging, subagent-driven development, and design brainstorming. Use for any non-trivial coding task, feature implementation, or bug fix. Mandatory invocation: if a skill applies, you MUST use it before any other action.'
---

# Superpowers

A complete software development methodology for coding agents, built on top of a set of composable skills. Superpowers transforms a general agent into a disciplined engineering partner that prioritizes TDD, systematic processes, and evidence-based verification.

## Pack Structure

```
superpowers/
├── SKILL.md                      (this file — entry point)
├── references/                   (shared platform tools + philosophy)
│   ├── antigravity-tools.md
│   ├── codex-tools.md
│   ├── gemini-tools.md
│   ├── hermes-tools.md
│   ├── philosophy-and-architecture.md
│   └── pi-tools.md
└── skills/                       (14 specialized skills)
    ├── brainstorming/            (Socratic design refinement)
    ├── systematic-debugging/     (4-phase root cause process)
    ├── test-driven-development/  (RED-GREEN-REFACTOR engine)
    ├── writing-plans/            (Task decomposition)
    ├── subagent-driven-development/ (Execution via subagents)
    ├── using-superpowers/        (Meta-skill: discovery & rules)
    └── ... (see Task Routing below)
```

## Task Routing — Choose Your Superpower

Start by reading `skills/using-superpowers/SKILL.md` — it defines the mandatory invocation rules and core behaviors. Then route your task:

| Phase | If the task is... | Read this sub-skill |
|---|---|---|
| **Design** | Starting creative work or new features | `skills/brainstorming/SKILL.md` |
| **Setup** | Starting work that needs isolation | `skills/using-git-worktrees/SKILL.md` |
| **Planning** | Have a spec, need to break it down | `skills/writing-plans/SKILL.md` |
| **Build** | Executing an implementation plan | `skills/subagent-driven-development/SKILL.md` |
| **Build** | Implementing a feature or bugfix | `skills/test-driven-development/SKILL.md` |
| **Debug** | Encountering bugs or test failures | `skills/systematic-debugging/SKILL.md` |
| **Verify** | About to claim work is complete | `skills/verification-before-completion/SKILL.md` |
| **Review** | Completing a task or major feature | `skills/requesting-code-review/SKILL.md` |
| **Review** | Receiving feedback from a human | `skills/receiving-code-review/SKILL.md` |
| **Ship** | Implementation complete, ready to merge | `skills/finishing-a-development-branch/SKILL.md` |
| **Meta** | Creating or editing skills | `skills/writing-skills/SKILL.md` |

## The Core Rules (Non-Negotiable)

1.  **Invoke BEFORE Response**: Relevant skills must be invoked before any response, action, or codebase exploration.
2.  **TDD Always**: Write failing tests before implementation code. Delete code written before tests.
3.  **Systematic Debugging**: Propose no fixes until the root cause is localized and reproduced.
4.  **Evidence over Claims**: Success requires proof (test output, build logs).

## Platform & Philosophy

Read `references/philosophy-and-architecture.md` for the foundational principles of the methodology. If you need platform-specific instructions for tools like Codex, Pi, or Antigravity, consult the relevant file in the `references/` directory.

## Notes on This Transformation

This skill is a faithful, complete port of the [obra/superpowers](https://github.com/obra/superpowers) repository. All 14 skills, their supporting scripts, and internal prompts have been preserved. Cross-skill references have been adjusted to resolve correctly within this pack's directory structure.
