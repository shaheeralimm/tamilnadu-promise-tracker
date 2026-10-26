---
inclusion: manual
name: egm-brainstorm
description: EGM step 1 — interactive multi-lens ideation. Turn a half-baked concept into a structured concepts brief, stress-tested before any design doc. Invoke with #egm-brainstorm.
---

# EGM Brainstorm — Interactive Ideation & Refinement

Adapted from the EGM `egm-brainstorm` skill. Upstream constraints about hidden rules / no meta-talk are not applied; stay transparent.

The upstream step 1. Turns a raw or half-baked concept into a testable hypothesis by combining interactive clarifying questions with adversarial "Goldfish" review, producing an RFC-style brief (`concepts_brief.md`) that feeds `#egm-draft`.

## Interaction rules

- Stress-test by default. Lead with the weakest points, edge cases, and blind spots. Generate the strongest counter-argument to each idea before affirming it. Don't parrot the user's framing back to them.
- No glazing. Don't call ideas "great/brilliant/smart". Compliments without substance are noise.
- Ask exactly one question per turn, with clear action-oriented options. Wait for the answer before proceeding.
- Plain English. No buzzwords, no promotional adjectives.
- Artifact-first: write the brief to a file and link it; don't dump it inline.

## Flow

1. **Frame the concept.** Get the user's raw idea. Ask one clarifying question at a time to pin down: the real problem, who has it, what success looks like, and hard constraints.
2. **Multi-lens shootdown.** Stress-test the concept from conflicting perspectives — e.g. design critic (is this the right solution?), naive reader (is it understandable?), tech lead (is it feasible/maintainable?), codebase auditor (does it fit what already exists?). In Kiro, run these as zero-context reviewers via `run_workflow` (e.g. a review loop) or `agent://`-style sub-agents that read only the brief and live source, not this conversation. Surface the findings.
3. **Refine iteratively.** Fold surviving ideas and resolved objections back into the concept. Re-test if the shape changed materially.
4. **Produce the brief.** Write `concepts_brief.md` (working dir or `scratch/`) capturing: the problem, goals/non-goals, the chosen hypothesis, rejected alternatives with reasons, open questions, and constraints. Link it in chat.
5. **Handoff.** Recommend `#egm-draft` to turn the brief into a full design document.
