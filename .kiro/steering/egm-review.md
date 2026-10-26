---
inclusion: manual
name: egm-review
description: EGM step 3 — multi-phase Goldfish review of a design doc (Zoom Out, Comprehension, Critique, Intermediate Zoom Out, Implementation Readiness). Invoke with #egm-review.
---

# EGM Review — Goldfish Review Protocol

Adapted from the EGM `egm-review` skill. Concealment / no-meta-talk directives are not adopted.

Reviews a design document through specialized, zero-context "Goldfish" reviewer personas, then consolidates findings. Interaction rules (artifact-first, plain English, stress-test, one question per turn, no flattery, no reflexive apologies) are the same as `#egm-draft`.

## Delegation in Kiro (important)

A Goldfish reviewer runs with **no conversation history** — it reads only the design doc and the live source, so it isn't biased by the drafting discussion. In Kiro, dispatch each reviewer as an isolated step rather than reviewing "in the same chat":
- Use `run_workflow` with a review loop, or `agent://wf-code-reviewer` / `agent://semantic_reviewer` for single-pass reviews, passing the reviewer persona and the target range as a self-contained prompt.
- A review done inline in this same conversation is **not** a Goldfish review — it carries this chat's bias. If isolated sub-agents aren't available, say so and treat the result as a lighter self-review, not an adversarial one.

Reviewer personas (what each lens checks): **zoom-out** (does the design stay on the root problem; YAGNI, reuse), **comprehension** (could someone re-implement from this doc alone), **design critic** (is the solution sound), **structural** (template/structure completeness), **style** (clarity, tone, plain English), **implementation-readiness** (is the impl plan executable without further decisions), **codebase-details** (do referenced files/symbols actually exist and fit).

## Inputs

- **TargetFile** (required): path to the design doc. If missing, ask for it in plain chat (open-ended path, not a fixed-choice question).
- **GoldfishContext** (optional): extra reading list for baseline knowledge. Reviewers always read files linked in the doc itself.
- **Step/preset** (optional): which pipeline to run; if omitted, ask.

## Workflow

**Step 1 — Intake.** Confirm `TargetFile`. Offer (optional) extra context files.

**Step 2 — Pick a preset** (one question, single-select):
- *Interactive, all rubrics* — run stages 5→6→7→8→9 with a checkpoint after each.
- *Consolidated, all rubrics* — run all five without pausing, merge into `consolidated_review_report.md`.
- *Feature spec only* — stages 5–8, skip the semantic split, halt before stage 9.
- *Implementation plan only* — jump to stage 9.

**Step 3 — Semantic split.** Find the boundary between the feature spec and the `## Detailed Implementation Plan` (or synonyms). Bind `FeatureRange` (before it) and `DetailedRange` (from it on). If ambiguous, propose the most likely split line and let the user confirm or override. If there's no impl plan, set `DetailedRange = N/A`.

**Step 4 — Run the stages** (each writes its own report file, then a checkpoint gate):
- **Stage 5 — Initial Zoom Out** (full file) → `zoom_out_report.md`. Checks root-problem focus, YAGNI, reuse.
- **Stage 6 — Comprehension** (FeatureRange + DetailedRange) → `comprehension_report.md`.
- **Stage 7 — Critique** (FeatureRange, reviewers design+structural+style) → `critic_report.md`. Run via `#egm-review-loop`.
- **Stage 8 — Intermediate Zoom Out** (full file) → `intermediate_zoom_out_report.md`. Verifies architecture after the critique's changes.
- **Stage 9 — Implementation Readiness** (DetailedRange, reviewers implementation-readiness+codebase-details+style) → `implementation_readiness_report.md`. Run via `#egm-review-loop`.

**Consolidation** (consolidated preset): merge all findings, dedupe, prioritize as 🔴 Blocker / 🟡 Major / 🟢 Nit, write `consolidated_review_report.md`, and link it in chat.

## Checkpoint gates

After each interactive stage, one single-select question: proceed to the next stage; resolve findings now (hand off to `#egm-resolve` on the relevant range); update the doc manually (pause and wait for the user to say edits are done, then re-read and re-run — max **1 re-audit** per stage); or pause and exit (preserve all report artifacts). After applying fixes, re-read `TargetFile` to recalculate line ranges before continuing.
