# How to Use This Skill

Companion guide for driving a "build your own X" learning project end-to-end. The full catalog (every tutorial, every language) lives in `original-catalog.md` — load that file when selecting resources for a chosen project.

## End-to-End Workflow

### 1. Scope the Project

Use the `interview-me` workflow to establish: what the user wants to build, which language they will use, their experience level, the time budget, and the target depth (toy implementation vs. working mini-system). Confirm the scope in writing before writing any code.

### 2. Select the Category and Tutorial

From `original-catalog.md`, find the section `#### Build your own <Category>` that matches the project. Each entry lists language, tutorial title, and a direct link. Prefer tutorials that: (a) match the chosen language, (b) are step-by-step guides (not just theory), (c) end with a working implementation. When several options exist, present the top 2-3 to the user and let them choose.

For a fully guided, test-driven version of popular projects (Redis, Git, Docker, SQLite, HTTP server, shell, BitTorrent, grep, etc.), suggest the interactive CodeCrafters courses at [codecrafters.io](https://codecrafters.io), which run the same "build your own X" philosophy with automated verification.

### 3. Plan with Incremental Slices

Follow `planning-and-task-breakdown`: decompose the target system into thin vertical slices that mirror the tutorial's step order. Example for a mini-Redis:

1. TCP server that accepts connections
2. RESP protocol parser (ping/pong, echo)
3. In-memory string store (set/get)
4. Expiry/TTL
5. Persistence (RDB snapshot or AOF)
6. Replication basics

Every slice ends with runnable code and passing tests. Do not jump to later steps before the current slice works.

### 4. Implement Test-Driven

Follow `test-driven-development` strictly: write the failing test (or failing acceptance case) that the tutorial step demands, then make it pass, then refactor. The tutorial's own end-of-step behavior is the acceptance criterion — e.g., "sending `PING` over a real socket must return `+PONG\r\n`".

### 5. Verify Against the Real Thing

Wherever possible, verify against the actual production system the user is recreating: a real `redis-cli` talking to the mini-Redis, a real `git clone` hitting the mini-Git, `curl` against the mini-HTTP-server. Evidence over assumption: capture the actual session output as proof.

### 6. Document and Ship

Follow `documentation-and-adrs` (record design decisions — e.g., why a protocol frame size was chosen) and `shipping-and-launch` (README with build/run instructions, known limitations, and what the implementation does NOT support).

## Prompting Recipes

| User intent | Suggested activation |
|---|---|
| "I want to build my own X in language Y" | Locate category → plan slices → implement test-driven |
| "Help me pick a learning project" | Show categories, difficulty spread, and time estimates; interview to match level |
| "Walk me through this tutorial step" | Run one tutorial step per session segment, verify before moving on |
| "My implementation fails this test" | `debugging-and-error-recovery`: reproduce against real system, localize, fix, guard |
| "Is my implementation correct?" | Run verification suite against the real production tool |

## Difficulty Ladder

Suggested progression by cognitive load (from the catalog's implicit ordering):

1. **Beginner:** Command-Line Tool, Template Engine, Simple Bot, Regex basics
2. **Intermediate:** Shell, Text Editor, Web Server, Database (mini), Git, Memory Allocator
3. **Advanced:** Programming Language (interpreter → compiler), Docker, Network Stack, BitTorrent, Emulator/VM
4. **Expert:** Operating System, Processor, 3D Renderer, Neural Network, Web Browser, Blockchain

## Guardrails

- A "build your own X" project recreates a system for learning; it is NOT production software. Say so explicitly in any generated README.
- Never copy-paste tutorial code wholesale: the user (or the agent) must write it; reading the guide is fine, typing the code is the learning.
- Keep every slice under ~200 lines; if a step exceeds that, split it.
- Respect each tutorial's license (individual guides have their own licenses; the catalog itself is CC0).
