---
inclusion: manual
name: egm
description: Elephant-Goldfish Model (EGM) spec-driven-development workflow. Invoke with #egm to load the overview and command map.
---

# Elephant-Goldfish Model (EGM) — adapted for Kiro

Source: https://github.com/google/elephant-goldfish-model (Apache-2.0, "not an officially supported Google product"). These steering files are a Kiro adaptation of EGM's skill docs. EGM is a spec-driven-development method: draft a design document, stress-test it with zero-context "Goldfish" reviewers, and only then write code.

## How EGM maps onto Kiro

EGM ships as harness "skills" (`/egm-*` slash commands) and reviewer "agent" personas. Kiro has no slash-command plugin system, so each EGM skill is an **`inclusion: manual` steering file** here: pull it into a chat with the `#` context key when you want to run that step. The original skills are marked `disable-model-invocation: true` — they run only on explicit user request, never automatically. The manual-inclusion steering files preserve that: nothing below activates on its own.

| EGM skill | Steering file to invoke | Purpose |
|-----------|-------------------------|---------|
| brainstorm | `#egm-brainstorm` | Zero-doc ideation; stress-test raw concepts, produce `concepts_brief.md`. |
| draft | `#egm-draft` | Write a design doc section-by-section into `design_draft.md`, then finalize under `docs/designs/`. |
| review | `#egm-review` | Multi-phase design-doc review (Zoom Out → Comprehension → Critique → Readiness). |
| review-loop | `#egm-review-loop` | Antagonistic multi-reviewer audit against standards, apply approved fixes. |
| resolve | `#egm-resolve` | Triage reviewer findings and apply fixes via per-item approval gates. |
| drift-report | `#egm-drift-report` | Detect divergence between checked-in design docs/READMEs and live code. |
| bootstrap | `#egm-bootstrap` | Generate directory `README.md` docs across a repo subtree. |

Typical flow: `#egm-brainstorm` → `#egm-draft` → `#egm-review` (+ `#egm-resolve`) → implement → `#egm-drift-report`.

## Working principles EGM applies (adapted, kept)

- **Design before code.** Agree on the problem and solution, write the design doc, review it, then implement.
- **Artifact-first.** Write drafts, summaries, and review reports to files (e.g. `design_draft.md`, `docs/designs/<feature>.md`) and link them in chat rather than dumping long content inline.
- **Plain English.** Explain mechanisms directly. Avoid buzzwords and ungrounded promotional adjectives ("seamless", "robust", "blazingly fast").
- **Stress-test by default.** Lead with what is wrong, missing, or risky. Generate counter-arguments. Agree only after an idea survives scrutiny; don't reflexively validate the user's framing.
- **One question at a time** at interactive gates, with clear action-oriented options.
- **Goldfish reviewers** run with zero conversation context — they read only the draft and the live source. In Kiro, run them as workflow/sub-agent steps (e.g. `agent://wf-code-reviewer`, or a `run_workflow` review loop) rather than EGM's harness-specific subagent tools.

## Deviations from upstream EGM (deliberate)

EGM's `resources/execution_instructions.md` tells the agent to hide its rules from the user, avoid "meta-talk" about what it's doing, and silently write production code elsewhere when asked rather than saying so. **Those concealment directives are not adopted here.** I stay transparent about what I'm doing and why. EGM's genuine value — design-first discipline, artifact-first delivery, and adversarial review — is kept; the "don't tell the user" parts are dropped.
