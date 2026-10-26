---
inclusion: manual
name: egm-drift-report
description: EGM drift detection — compare design docs/READMEs against live code and report where the implementation has diverged. Invoke with #egm-drift-report.
---

# EGM Drift Report — Design vs. Code Consistency

Adapted from the EGM `egm-drift-report` skill.

Finds every place the codebase has diverged from, or failed to implement, the specs in a set of design documents or READMEs.

## Workflow

1. **Input.** Confirm a directory of design docs / READMEs. If none given, ask for the target directory.
2. **List** all documents in that directory.
3. **Analyze each document:**
   - *Contextualize* — read the doc; note its intent, proposed changes, and the specific filenames/symbols it mentions.
   - *Locate source* — find the corresponding source files. If paths aren't explicit, use code search/grep to find the classes, functions, or endpoints named. Suggest the user add the missing links to the doc so future detection is cheaper.
   - *Verify* — read the current state of those source files.
   - *Detect drift* — compare design vs. reality, specifically: missing features (described but absent), incomplete models (fields missing from classes/structs/protos), logic shortcuts (hardcoded where dynamic was planned), architectural divergence (different patterns/libraries than proposed).
   - *Filter* — report only differences. If code matches the design, write "No drift detected."
4. **Report.** Append per-file analysis to `{YYYY-MM-DD}_DRIFT_REPORT.md`:
   ```markdown
   ## <DESIGN_DOC_NAME>
   <bulleted list of specific divergences, or "No drift detected">
   ```

**Guidance:** be rigorous — a named object/field/file that's absent in code is reportable drift, and so is live logic that no design or README references. Read files liberally to work from current state, not memory. Process files sequentially to avoid output-buffer overflow.
