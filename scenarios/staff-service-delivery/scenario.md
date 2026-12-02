# Staff service delivery: prepare a response for review

**Hill:** `staff-service-delivery` · **Outcome:** less routine handling without weakening decisions · **Journey/process:** staff receives request → finds policy → prepares response or routes exception · **Owner:** Registry service owner · **Decision:** discovery; investigate reviewed drafting.

## Problem

Registry staff may spend time finding current policy and gathering information before answering routine course-change questions. Exceptions may be sent back and forth. Measure handling and rework before changing the workflow.

## Baseline

Not established. Observe routine and exception cases, define when work starts and ends, and count revisions and misroutes. Worked baseline: 20 examples, 14 median handling minutes and 18 first-pass rubric successes.

## Outcome

At least 20% lower median staff handling time, with no loss of first-pass quality, no increased rework or reviewer load without funded staffing, and zero unapproved actions or sends. Use comparable cases and count all attempts, including exceptions.

## Proposed change

Compare manual review and a maintained response template with prepared assistance conditioned on a named human reviewer. Keep the simpler route when it meets the target.

## Experience

The [registry example](../../content/pages/registry.md) supports manual review, prepared guidance and a separately approved local review flag. Choose an exception and route it for a staff decision. No referral is actually dispatched; the flag does not update a registry record.

## Operating model

The service owner standardises intake and definitions. Registry staff inspect the policy and make case decisions; supervisors own exceptions and staffing. The data owner controls case access and retention; finance and the sponsor approve any investment.

## Human-agent model

There is no live agent. A future draft-only tool may assemble permitted context and propose wording; staff edit, reject or approve the exact version. Distinguish read access, review authority and any independently approved action. Changes to source evidence invalidate a review; do not auto-send or decide exceptions.

## Platform

Use versioned guidance and authoritative case systems. Before any pilot, scope staff access, provenance, approvals and audit trail. The [human-reviewed workflow pattern](../../docs/agentic-patterns.md#human-reviewed-workflow) documents a conditional Microsoft option for review gates and a simpler checklist alternative. No connected workflow or licence is required here.

## Economics

Actual costs are **not established**. Measure template setup and upkeep, staff review, exception handling and rework before comparing running cost per case and per first-pass success. Any capacity released would be used on complex cases, not booked as savings. See the [round-dollar illustration](../../docs/transformation-hills.md#value-and-economics) for the calculation only.

## Controls

Scope access and show the applicable policy. Keep confidential cases out of examples; use no real data. Deny missing approvals and send exceptions to a person. Live governance must verify authorisation, audit, retention, review capacity and fallback before piloting.

## Evidence

See [evidence.yaml](evidence.yaml). Example median falls from 14 to 10 minutes, with first-pass quality unchanged (18 of 20); this is not observed service performance. Review traces in the demo show local state only.

## Decision

Investigate reviewed drafting. Registry must confirm approval and staffing gates and compare the simple template before proposing a pilot. Refine or stop if the draft merely shifts work to review.

## Next hill

Use the approval and exception pattern in one separate staff service only after reconfirming policy, data scope, reviewer authority and funding. HR, finance and procurement are not built or approved.
