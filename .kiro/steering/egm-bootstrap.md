---
inclusion: manual
name: egm-bootstrap
description: EGM bootstrap — generate/correct EGM-compliant README contract files bottom-up across a repo subtree, documenting interface, invariants, side effects. Invoke with #egm-bootstrap.
---

# EGM Bootstrap — README Contract Generation

Adapted from the EGM `egm-bootstrap` skill.

Creates, corrects, and verifies EGM-compliant `README.md` contract files across a directory tree, so each package documents its interface, invariants, and side effects for humans and agents.

- **Peanuts** — leaf component-package READMEs with concrete file contracts.
- **Hay** — parent blueprint READMEs that roll up child contracts into a high-altitude index.

## Constraints

- **Documentation only** — never write or refactor functional source code.
- **No VCS** — no `git add`/`git commit`; write files locally, leave committing to the user.
- **Safety gate** — if discovery finds more than **15** subdirectories, stop and get explicit user approval before full-tree execution.
- Produce clean Markdown directly (valid headers, tables, fenced code). Run a configured formatter (e.g. `npx prettier --write`) only if the repo already uses one.

## Inputs

- **path** (required) — root directory to bootstrap.
- **target_filename** (optional, default `README.md`) — use an alternate like `EGM.md` when human-maintained READMEs must not be modified.

## Workflow

**Step 0 — Ecosystem discovery.** Inspect the root for build manifests to derive a `VerificationCommand`: `package.json`→`npm test`, `Cargo.toml`→`cargo test`, `go.mod`→`go test ./...`, `pyproject.toml`/`pytest.ini`→`pytest`, `Makefile`→`make test`, `BUILD`→`bazel test ...`. None found → `<test-command>` placeholder.

**Step 1 — Scope (BFS).** Map the tree level-by-level (never a recursive `find`/`ls -R`). Ignore symlinks and hidden/system dirs (`.git`, `node_modules`, `venv`, `dist`, `build`, `third_party`), honor `.gitignore`/`.egmignore`. Trip the 15-directory safety gate if exceeded.

**Step 2 — Prune bottom-up.** Keep directories that contain recognized source/schema/IDL files or have child dirs that do; drop test-only and non-code directories.

**Step 3 — Document each directory post-order (deepest first).** For each dir `D`, scan its source to compile the true symbol boundary (a read-only explorer scout: cap ~50KB/dir, ~300 lines/file, prioritize interface/schema/header files then entry points then other source, ignore tests; on failure use `(Details pending)` placeholders and continue). Propagate child interface summaries up to parents. If `target_filename` already exists, don't overwrite — read it, extract its symbols/notes, merge with the scout's findings, and update in place preserving developer notes. Classify `D`:
- **Component Package (Peanut)** — has direct source files → Component template.
- **Repository Blueprint (Hay)** — only child dirs with contracts → Intermediate Blueprint template.

Links: use relative paths (`./child/README.md`, `../sibling/...`) only to files that actually exist; link non-contract assets (e.g. `./child/SKILL.md`) directly or as plain bullets; never emit speculative links to missing files. Absolute/repo paths for cross-package references.

**Step 4 — Root.** The root `path` is always a Repository Root Blueprint. Preserve any existing title/overview; if the root has direct source, add a `## Local Interface & Invariants` section. Roll up all top-level subdirectory boundaries.

**Step 5 — Verify (mandatory).** Read every created/modified contract file and confirm: Interface/Invariants/Side Effects sections present and populated; clean Markdown; every relative link resolves to a real file (remove/fix broken ones); verification targets match the project's test config. Then optionally offer to run `#egm-drift-report` on the generated contracts.

## Templates

**Component Package (Peanut):**
```markdown
# [Component Name]
## Overview
[Architectural role and goals]
## Interface
- [Public classes, functions, symbols; links to child contracts]
## Invariants
- [State/call invariants to preserve]
## Side Effects
- [Mutations, network, disk, locks, external effects]
## Verification
- Run: `<test-command>`
```

**Repository Root (Blueprint / Hay):**
```markdown
# [Repository Name] Blueprint
## System Overview
[High-altitude overview]
[Optional] ## Local Interface & Invariants
- [Direct symbols/invariants/side effects of root files]
## Subdirectories & System Boundaries
- [Name]: [relative link to child contract] - [summary]
## Global Invariants
- [System-wide constraints crossing components]
## Global Side Effects
- [Shared resources, DBs, external integrations]
## System Verification
- Run: `<test-command>`
```

**Intermediate Blueprint:**
```markdown
# [Directory Name]
## Overview
[Factual overview of grouped subdirectories]
## Subdirectories & Boundaries
- [Name]: [relative link to child contract] - [summary]
```
