---
inclusion: manual
name: egm-review-loop
description: EGM antagonistic review loop — spawn concurrent isolated reviewers against a doc range, consolidate findings, resolve, repeat until clean. Invoke with #egm-review-loop.
---

# EGM Review Loop — Antagonistic Review Driver

Adapted from the EGM `egm-review-loop` skill. Concealment directives are not adopted.

Drives the iterative "sharpen" cycle: isolated adversarial auditors (Goldfish) find problems, the persistent drafting context (Elephant) evaluates and applies approved fixes, repeat until clean. Used standalone or as the engine behind `#egm-review` stages 7 and 9.

## Two memory models

- **Goldfish (auditors)** — run in fresh, isolated context so they catch unstated assumptions without this chat's bias. In Kiro, dispatch via `run_workflow` review loops or `agent://` reviewer agents. A review done inline in this conversation is not a Goldfish review.
- **Elephant (resolver)** — this conversation, which holds the design reasoning and applies fixes via `#egm-resolve`.

## Inputs

- **TargetFile** — the document.
- **SemanticTarget** — a stable descriptive target (e.g. a header/section id) or `full file`. Used to re-locate line ranges each round even after edits.
- **Reviewers** — reviewer shortnames: `design_critic`, `structural`, `style`, `implementation_readiness`, `codebase_details`, `comprehension`, `zoom_out`.
- **Standards** — map each reviewer to a standard: `feature-spec-standard`, `implementation-readiness-standard`, `zoom-out-standard`, `heilmeier-standard`, `re-implementation-standard`.
- **GoldfishContext** — reading list (source files, dirs, docs) establishing the reviewers' baseline.

Recommended pairings: feature specs → `design_critic` + `structural` (both on `feature-spec-standard`); implementation plans → `implementation_readiness` (on `implementation-readiness-standard`) + `codebase_details`.

If inputs are missing, prompt for the missing ones one at a time, confirm the consolidated plan, then start.

## The loop

**2.1 Re-resolve the target.** Before every iteration, re-read `TargetFile` and re-locate `SemanticTarget` to get current start/end lines (the file may have been edited last round).

**2.2 Run the swarm.** Dispatch the requested reviewers as isolated steps. Each reads its persona mandate, audits the target range against its standard with `GoldfishContext`, and returns findings with severity (🔴 Blocker / 🟡 Major / 🟢 Nit), line numbers, discrepancy, and rationale. Consolidate into one flat `FindingsList` (dedupe).

**2.3 Resolve.** Hand `TargetFile` + range + `FindingsList` to `#egm-resolve`: categorize CONTEST vs PROPOSE FIX, write `goldfish_review_report.md`, present the decision gate, apply approved edits.

**2.4 Iterate at a turn boundary.** Respect the turn-taking checkpoint in `#egm-resolve`: stay idle until the user explicitly asks for another round. Repeat from 2.1 until reviewers report zero findings or the user halts.

**Step 3 — Finish.** If running under `#egm-review`, hand back to it. Standalone: report completion and ask whether to proceed or stop.
