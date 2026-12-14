---
name: review-evidence
description: Turn supplied test results or walkthrough notes into a reproducible evidence note for a reviewer or PR. Use when someone asks what was actually checked on a change and what remains untested. Report only; this is not a proposal-readiness audit, an instruction to fix code, or approval to merge.
---

# Report what a reviewer can reproduce

Use the case, steps and evidence the contributor supplies. No repository access, browser, credentials or posting privileges are required. Use only invented examples in public notes. Do not request private logs or identifying details.

## What to return

- **Case and steps:** Name the affected task, revision or surface if known, starting state and shortest sequence another person can repeat. Flag a missing prerequisite rather than guessing it.
- **Expected:** State what should happen and why, using the specified requirement or agreed guardrail. If the expectation is disputed or absent, say so.
- **Observed and source:** State what the supplied evidence shows and where it came from. Attribute another person's observation to their notes; don't call it your own verification. If it differs from the expectation, describe the difference and its consequence. A build result is evidence about the build, not the browser.
- **Not tested:** Name material limits or the next check. Use **not tested** when there is no observation, **blocked** when an attempted check could not finish, and describe a mismatch when an observed result contradicts the expectation. Do not silently turn any of these into a pass.

Stop with a draft note. Do not edit code, post to an issue or PR, approve, merge or deploy. A reviewer can repeat the steps; a maintainer decides what to do. For an audit of a *written proposal's readiness*, use `quality-gate-audit`; to design a comparison before any observations exist, use `comparison-design`.

## Worked example: did switching cases retain the local action?

**Invented contributor notes:** "In the Registry demo I approved the routine case, switched to Late supporting information and saw that the routine approval was gone. I didn't try the staff-decision control."

**Case and steps:** In Registry, choose the routine course request, find guidance and approve the local action. Switch to **Late supporting information**, find guidance again, and inspect the available controls.

**Expected:** Approval for the routine case must not carry over. The late case is for a staff decision.

**Observed and source:** According to the contributor's walkthrough notes, the routine approval disappeared on switching cases. This observation concerns page state only.

**Not tested:** The staff-decision control was not tried. Nothing here establishes a dispatched referral or a changed university record.

**When evidence is thinner:** If the only input is "the build passed", report that as the contributor's build result. Mark the case switch and its outcome **not tested**; give the steps above as a proposed check, not as evidence it ran.
