# Learning Tracks and Difficulty Ladder

Suggested progression through the catalog, ordered by cognitive load. All categories and tutorial links are in `original-catalog.md`.

| Level | Categories | Why |
|---|---|---|
| Beginner | Command-Line Tool, Template Engine, Bot, Regex basics | Small scope, immediate feedback, forgiving error models |
| Intermediate | Shell, Text Editor, Web Server, mini-Database, Git, Memory Allocator | Real protocols and I/O; still completable in days to weeks |
| Advanced | Programming Language (interpreter → compiler), Docker, Network Stack, BitTorrent, Emulator/VM, Neural Network | Requires understanding of kernels, protocols, or execution models |
| Expert | Operating System, Processor, 3D Renderer, Web Browser, Blockchain, Game Engine | Deep systems knowledge; weeks to months |

## Popular First Projects (most tutorials available)

The catalog concentrates on a few well-documented systems. These are the safest first choices because the tutorial ecosystem around them is richest: **Web Server** (73 tutorials, Python/Node.js dominant), **Programming Language** (41 tutorials), **Game** (34 tutorials), **Blockchain/Cryptocurrency** (21), **Operating System** (19), **Neural Network** (17), **Bot** (15), **Front-end Framework/Library** (14), **Database** (13), **Emulator/Virtual Machine** (13), **3D Renderer** (11).

## CodeCrafters Guided Courses

For a fully guided, test-driven version of the most popular projects, [CodeCrafters](https://codecrafters.io) runs interactive courses that verify every step automatically. Available tracks include: Redis (resp-parser, in-memory store, persistence, replication), Git (protocol, packfiles), Docker (namespaces, cgroups, overlayfs), SQLite (B-trees, SQL parsing), HTTP Server, Shell, BitTorrent, Grep, and more. Suggest these when the user wants automated validation rather than self-directed following of external tutorials.

## Language Selection Heuristic

Match the tutorial's language to the user's goal, not to the system being built. Prefer Go for networking/system daemons (redis, docker, git have strong Go tutorials), C for low-level systems (OS, allocator, shell), Python for ML/AI and quick prototypes, JavaScript/TypeScript for frontend frameworks and web servers, Rust for modern systems programming, and C++ for graphics/rendering.
