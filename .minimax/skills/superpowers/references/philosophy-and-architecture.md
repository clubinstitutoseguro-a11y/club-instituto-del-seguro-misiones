# Superpowers Philosophy & Architecture

Superpowers is a complete software development methodology for coding agents, built on top of a set of composable skills. It is designed to transform a general-purpose agent into a disciplined engineering partner.

## Core Philosophy

- **Test-Driven Development (TDD)**: Write tests first, always. Superpowers enforces a strict RED-GREEN-REFACTOR cycle. If code is written before a failing test exists, it is considered a violation.
- **Systematic over Ad-hoc**: Every action follows a defined process. Guessing is replaced by systematic debugging and planning.
- **Complexity Reduction**: Simplicity is the primary goal. Abstractions must earn their keep.
- **Evidence over Claims**: No task is "done" until verification passes with evidence. Assertions of success require proof (test output, build logs).
- **YAGNI & DRY**: "You Aren't Gonna Need It" and "Don't Repeat Yourself" are foundational principles for all implementation.

## The Superpowers Workflow

The system operates through a sequential chain of specialized skills:

1.  **brainstorming**: Socratic design refinement before any code is touched.
2.  **using-git-worktrees**: Isolation of feature work in dedicated workspaces.
3.  **writing-plans**: Decomposition of requirements into atomic, verifiable tasks.
4.  **subagent-driven-development**: Execution of tasks via fresh subagents with two-stage review.
5.  **test-driven-development**: The implementation engine (RED-GREEN-REFACTOR).
6.  **requesting-code-review**: Pre-merge quality gates and requirement verification.
7.  **finishing-a-development-branch**: Integration and cleanup.

## Implementation Guardrails

- **Mandatory Invocation**: If a skill applies, it MUST be invoked. There is no choice or rationalization for skipping a skill.
- **Checklists as Todos**: Every skill checklist must be converted into active tasks.
- **Subagent Isolation**: Implementation tasks are ideally executed by fresh subagents to prevent context pollution and ensure task independence.
- **Root Cause Discipline**: Debugging starts with reproduction and localization, never with proposed fixes.
