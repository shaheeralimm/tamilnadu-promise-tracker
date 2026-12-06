---
inclusion: manual
name: egm-draft
description: EGM step 2 — draft a design document section-by-section from a concepts brief or notes, with an approval gate per section. Invoke with #egm-draft.
---

# EGM Draft — Design Document Construction

Adapted from the EGM `egm-draft` skill. The upstream "NO CODE / silent / no meta-talk" execution instructions are NOT adopted; be transparent about what you're writing and why.

Guides the user through writing a technical design document based on an aligned problem and requirements (from `#egm-brainstorm` or user notes). Write the document iteratively into `design_draft.md` as the conversation progresses, one section at a time, with an approval gate after each.

## Interaction rules

- **Artifact-first.** Never dump large drafts in chat. Write to `design_draft.md` with your file tool, then tell the user the path and ask for review.
- **Plain English.** Explain mechanisms directly. No buzzwords, no promotional adjectives ("seamless", "robust", "blazingly fast") or decorative adverbs.
- **Stress-test, don't glaze.** Lead with what's wrong/missing/risky. Don't use validating adjectives or reflexive apologies; give the corrected technical logic directly.
- **One question per turn** at each gate, with clear options.
- **No implementation code in the draft.** Pseudocode, APIs, and schemas are fine.

## Section Approval Gate (after each section in steps 2–5)

After writing/updating a section in `design_draft.md`:
1. Output a short chat summary first: which section was drafted, 2–3 key decisions, and the path/link to `design_draft.md`.
2. Then ask one question: approve this section and proceed, or request revisions. Apply any revisions, notify the user, and re-present the gate. If revisions are requested with no detail, ask what to change rather than looping.

## Workflow

**Step 1 — Ingest context.** If a context file is given (`docs/designs/<feature>.md`, `concepts_brief.md`, or `discussion_summary.md`), read it. Otherwise check for `concepts_brief.md`, then `discussion_summary.md` (working dir or `scratch/`); if neither exists, ask the user for the problem statement, goals, and technical context, or offer `#egm-brainstorm`. Confirm the starting context, then get explicit go-ahead.

**Step 2 — Overview, Goals, Problem Statement.** Write "The Problem", "Overview", "Goals", "Non-Goals". Emphasize the *why* over the *how*. Save, link, gate.

**Step 3 — Technical Plan.** Describe proposed changes in prose: new components, modified files, API changes. Include ASCII/Mermaid diagrams for data flow. Append to the draft. Save, link, gate.

**Step 4 — Alternatives Considered.** List alternatives debated and rejected, each with an explicit reason (latency, scaling, team familiarity, etc.). Append. Save, link, gate.

**Step 5 — Detailed Implementation.** One unified list detailed enough to implement without further decisions. Enumerate EVERY file created/changed/deleted (including docs, schema, config, tests), each with a rationale (what changes and why). Use relative paths. No actual code. Append. Save, link, gate.

**Step 6 — Finalize.** Ask where to save (detected `docs/designs/` or a custom path). If `<DESIGN_DIR>/SITEMAP.md` exists, register the new design. Self-check the draft for focus on the root problem, YAGNI (no premature optimization/speculative logic), reuse, and no repetition; raise any issues and confirm before refining. Write `design_draft.md` contents to `<DESIGN_DIR>/<FEATURE>.md` with clean Markdown. Hand off: recommend `#egm-review <DESIGN_PATH>`.
