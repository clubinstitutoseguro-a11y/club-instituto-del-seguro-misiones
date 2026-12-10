---
name: build-your-own-x
description: 'Complete catalog and guided workflow from the codecrafters-io/build-your-own-x repository: 359 step-by-step tutorials across 30 categories for rebuilding favorite technologies from scratch (web servers, databases, git, docker, OS, compilers, neural networks, games, blockchains, and more). Use when the user wants to build, learn, or be guided through building any technology from scratch, when they ask to "build your own X", pick a learning project, or follow a recreation tutorial in a chosen language.'
---

# Build Your Own X

Faithful port of the [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) repository — the definitive curated collection of "build your own technology" tutorials, created by Daniel Stefanovic and maintained by CodeCrafters, licensed CC0.

> *What I cannot create, I do not understand — Richard Feynman.*

## Catalog Contents (Complete — Nothing Removed)

The full original catalog — every one of the 359 tutorial entries, all 30 category sections, every language tag and link — is preserved verbatim in `references/original-catalog.md`. Do not paraphrase or select from it when the user asks what tutorials exist; load the file and quote it.

| Section | Where |
|---|---|
| Intro, table of contents, banner | `references/original-catalog.md` lines 1-41 |
| 30 category sections with all tutorials | `references/original-catalog.md` lines 44-496 |
| Contribute + Origins & License (CC0) | `references/original-catalog.md` lines 497-505 |

Category overview (tutorial counts): Web Server (73), Programming Language (41), Game (34), Blockchain/Cryptocurrency (21), Operating System (19), Neural Network (17), Bot (15), Front-end Framework/Library (14), Database (13), Emulator/Virtual Machine (13), 3D Renderer (11), Command-Line Tool (9), Regex Engine (9), Git (7), Shell (7), Physics Engine (7), Docker (6), Search Engine (6), Text Editor (6), Augmented Reality (6), BitTorrent Client (5), Template Engine (5), Network Stack (4), AI Model (3), Visual Recognition System (2), Web Browser (2), Distributed Systems (1), Memory Allocator (1), Processor (1), Voxel Engine (1), plus Uncategorized.

Languages covered include C, C++, C#, Go, Java, JavaScript/TypeScript, Python, Rust, Ruby, PHP, Nim, F#, Common Lisp, Assembly, Verilog, Kotlin, Swift, Haskell, Bash, Clojure, and language combinations.

## Reference Files

| File | Purpose | Load when... |
|---|---|---|
| `references/original-catalog.md` | The complete verbatim catalog (359 tutorials, 30 categories) | Listing tutorials, finding resources for a project, any lookup of what exists |
| `references/tracks.md` | Difficulty ladder, popular-first-projects, CodeCrafters guided courses, language-selection heuristics | Choosing a project, estimating difficulty, picking a language |
| `references/how-to-use.md` | End-to-end workflow (scope → select → plan → implement → verify → ship), prompting recipes, guardrails | Actually driving a build-your-own-X project with the user |

## Invocation Workflow

1. **Read `references/how-to-use.md`** to learn the six-step workflow: scope the project, select category and tutorial, plan incremental slices, implement test-driven, verify against the real system, document and ship.
2. **Load `references/original-catalog.md`** to find the matching category and present the tutorials (with language tags and links) to the user.
3. **Consult `references/tracks.md`** for difficulty guidance and to suggest guided CodeCrafters courses when automated step verification is desired.
4. Drive the implementation using `planning-and-task-breakdown`, `test-driven-development`, and `debugging-and-error-recovery` as active skills, verifying each slice against the real production system being recreated (e.g., `redis-cli` against a mini-Redis).

## Guardrails

A build-your-own-X project recreates a system for learning — it is not production software, and generated READMEs must say so. Tutorial code must be typed out by the learner (or agent writing alongside the guide), never copy-pasted wholesale. Keep every implementation slice under ~200 lines. Individual tutorials carry their own licenses; the catalog itself is CC0.
