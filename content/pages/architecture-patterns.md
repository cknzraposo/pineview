---
id: architecture-patterns
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Architecture patterns
description: Five repeatable designs, from explaining approved information to preparing work for human review.
---

Keep identity, access checks, recorded facts, calculations and policy rules outside model judgement. A model may help interpret a variable request or explain approved results, but only when that adds value over a simpler approach.

## Knowledge-grounded guidance

**Use it** when answers are in approved content but people struggle to find or compare them. Prefer navigation, filters or a maintained FAQ when those meet the need.

**Flow:** Receive a question, retrieve current sources the caller may see, and return a cited explanation and next step. A content owner maintains access scope and effective dates. Do not infer personal status or eligibility.

**Fallback and evidence:** Decline to guess if evidence is stale, conflicting or missing; point to the responsible adviser. Reuse source and citation conventions. Test citation accuracy, outdated policy and access to restricted sources.

## Authorised status explanation

**Use it** when someone needs help interpreting their own status. Prefer a plain-language status view with fixed next-step links when the states and actions are stable.

**Flow:** Verify identity and record-level access, read the authoritative status and timestamp, apply maintained next-step rules, and explain the verified result. Do not calculate eligibility, predict decisions or modify records.

**Fallback and evidence:** Withhold details on denied access. Mark missing or stale data as unknown and send disputes to the record owner. Reuse the read contract and freshness rules. Test cross-user access and whether pending decisions are incorrectly shown as final.

## Read-only checklist coordination

**Use it** when steps depend on several services. Prefer a static checklist for a common path or deterministic rules where the states can already be combined reliably.

**Flow:** Read statuses the user may see and apply maintained dependency rules. Show confirmed, pending and unknown steps with their owners and freshness. Keep all transactions in the authoritative services; the checklist has no write permission.

**Fallback and evidence:** Do not mark dependent steps complete when a source is stale, unavailable or contradictory. Route exceptions to the step owner. Reuse a step and dependency contract. Test inaccessible steps, partial outages and misleading readiness.

## Human-reviewed workflow

**Use it** to prepare evidence or a draft where accountable judgement is needed. Prefer a form or standard template for predictable cases.

**Flow:** Verify staff and case access, assemble the applicable policy and evidence, and prepare a sourced draft with gaps called out. An authorised reviewer revises, approves or rejects the actual version. Separate the permissions to read, review and perform any separately approved action.

**Fallback and evidence:** Rejection, expired approval, changed evidence or failed permissions stop the action. Reuse review states and audit records. Test duplicate requests, stale drafts and whether reviewers can spot and correct errors without undue effort.

## Governed university-data insights

**Use it** to explore approved aggregate measures for planning or pilot evaluation. Prefer an existing report for fixed questions. Do not score individual learners.

**Flow:** Authorise the question and data scope, resolve an agreed measure, calculate it deterministically and apply disclosure controls. Return the definition, population, freshness and limitations; the data steward or service lead interprets the result.

**Fallback and evidence:** Withhold results that might identify individuals or use an unagreed measure. Reuse metric contracts, disclosure checks and independently checked benchmark answers. Test small cohorts, changed definitions and wrong denominators.

## What teams can share

An AI factory could maintain common contracts, permission checks, evaluation fixtures, release criteria, monitoring and rollback procedures. Each service team still owns its data access, policy, content, escalation and outcome. Reusing an architecture does not transfer permissions or approvals.

[See the patterns applied to the student lifecycle](#/pattern-library/use-cases).
