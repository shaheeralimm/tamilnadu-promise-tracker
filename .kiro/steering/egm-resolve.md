---
inclusion: manual
name: egm-resolve
description: EGM remediation — triage Goldfish review findings (contest vs propose fix) and apply approved edits to a design doc via per-item gates. Invoke with #egm-resolve.
---

# EGM Resolve — Triage & Apply Review Findings

Adapted from the EGM `egm-resolve` skill. Concealment / silent-subprocess directives are not adopted; always tell the user what's being applied.

Operates in the drafting conversation (the "Elephant" context, which remembers the design reasoning) to process the flat findings list produced by `#egm-review` / `#egm-review-loop`, defend sound design choices, and apply approved textual fixes.

## Inputs

- **TargetFile** — the design doc.
- **LineRange** — exact lines or `full file`.
- **FindingsList** — aggregated findings from the reviewers.

If any are missing, onboard one question at a time until all are set, then confirm before continuing.

## Workflow

**Step 1 — Read.** Read `TargetFile` at `LineRange`, parse `FindingsList`.

**Step 2 — Categorize each finding:**
- **CONTEST** — the critique is wrong or misreads the code/design. Cite exact code or doc evidence defending the current text.
- **PROPOSE FIX** — the critique is valid. Define a precise replacement or structural edit.

**Step 3 — Write the annotated report** to `goldfish_review_report.md`, findings ordered by severity, each with: reviewer persona, affected scope (file + line link), discrepancy, rationale, your call (CONTEST / PROPOSE FIX), justification, and the exact proposed edit.

**Step 4 — Resolution gate.** Tell the user the report is written and link it, then offer (and go idle, waiting):
- *Comment on the file* — leave inline approve/reject/contest marks.
- *Auto accept* — batch-apply every PROPOSE FIX, skip CONTEST items.
- *Continue* — apply nothing, move on.
- *Interactive breakdown* — walk every item (fix and contested) one at a time: show the full finding and reasoning, ask the user to accept / skip / discuss (or for a contest: agree / overrule / discuss), record decisions without editing yet, then apply all accepted edits at the end in one pass.
- *Custom instruction* — any out-of-band request.

Do not edit files until a decision is made.

**Step 5 — Sync & exit.** After edits, re-read the file to confirm it's still valid Markdown and structurally coherent, mark the report `Status: resolved`, and report back the counts: accepted fixes, contested items, remaining unaddressed issues.
