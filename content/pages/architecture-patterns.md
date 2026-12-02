---
id: architecture-patterns
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Architecture patterns
description: Five repeatable designs, from explaining approved information to preparing work for human review.
---

Keep identity, access checks, recorded facts, calculations and policy rules outside model judgement. A model may help interpret a variable request or explain approved results, but only when that adds value over a simpler approach.

Try the prepared examples below to see a pattern's key behaviour. Each runs locally with example data; none implements a live agent or proves that its proposed controls work.

## Knowledge-grounded guidance

**Use it** when answers are in approved content but people struggle to find or compare them. Prefer navigation, filters or a maintained FAQ when those meet the need.

### Sources and authority

**Flow:** Receive a question, retrieve current sources the caller may see, and return a cited explanation and next step. A content owner maintains access scope and effective dates. Do not infer personal status or eligibility.

### Try the prepared example

**Follow along:** In the [Student Guide](#/demo), choose **Environment & climate** and **Online**, then select **Show study options**. On the Climate and Communities result, open **See where this information comes from**. Then select **Ask an admission eligibility question**.

**Look for:** A source supports the programme match, but not an eligibility decision. The guide points you to an adviser rather than guessing; it does not contact anyone.

### Test before a pilot

**Fallback and evidence:** Decline to guess if evidence is stale, conflicting or missing; point to the responsible adviser. Reuse source and citation conventions. Test citation accuracy, outdated policy and access to restricted sources.

## Authorised status explanation

**Use it** when someone needs help interpreting their own status. Prefer a plain-language status view with fixed next-step links when the states and actions are stable.

### Sources and authority

**Flow:** Verify identity and record-level access, read the authoritative status and timestamp, apply maintained next-step rules, and explain the verified result. Do not calculate eligibility, predict decisions or modify records.

### Try the prepared example

**Follow along:** In the [application navigator](#/application), open **Presenter controls**. Under **Application scenario**, choose **One item is needed**, then switch to **Staff review needed**.

**Look for:** A missing item gives the applicant a next step; a review case directs them to an adviser instead of predicting the outcome. The preset is not a real record or an authorisation check.

### Test before a pilot

**Fallback and evidence:** Withhold details on denied access. Mark missing or stale data as unknown and send disputes to the record owner. Reuse the read contract and freshness rules. Test cross-user access and whether pending decisions are incorrectly shown as final.

## Read-only checklist coordination

**Use it** when steps depend on several services. Prefer a static checklist for a common path or deterministic rules where the states can already be combined reliably.

### Sources and authority

**Flow:** Read statuses the user may see and apply maintained dependency rules. Show confirmed, pending and unknown steps with their owners and freshness. Keep all transactions in the authoritative services; the checklist has no write permission.

### Try the prepared example

**Follow along:** Open the [onboarding comparison](#/explore/onboarding) and choose **Timetable status is stale**. Then choose **Record access denied**.

**Look for:** The stale step is unknown and the Timetable team owns the hand-off. Denied access shows no record details and still offers staffed support. Invented statuses exercise the display rules, not live permissions or measured readiness.

[Read the onboarding hill’s delivery view](#/explore/hills/student-onboarding/delivery). To see the original checklist, choose **One item is needed** in the [application navigator’s](#/application) **Presenter controls** and follow **getting ready to start**. Checking a task in the available checklist only updates local progress.

### Test before a pilot

**Fallback and evidence:** Do not mark dependent steps complete when a source is stale, unavailable or contradictory. Route exceptions to the step owner. Reuse a step and dependency contract. Test inaccessible steps, partial outages and misleading readiness.

## Human-reviewed workflow

**Use it** to prepare evidence or a draft where accountable judgement is needed. Prefer a form or standard template for predictable cases.

### Sources and authority

**Flow:** Verify staff and case access, assemble the applicable policy and evidence, and prepare a sourced draft with gaps called out. An authorised reviewer revises, approves or rejects the actual version. Separate the permissions to read, review and perform any separately approved action.

### Try the prepared example

**Follow along:** In the [registry workspace](#/registry), choose **Late supporting information**, select **Find guidance with assistance**, inspect **View source**, then select **Route for staff decision**.

**Look for:** The workspace shows the policy and a prepared response, then flags the exception for a person. It sends nothing and changes no case record.

### Test before a pilot

**Fallback and evidence:** Rejection, expired approval, changed evidence or failed permissions stop the action. Reuse review states and audit records. Test duplicate requests, stale drafts and whether reviewers can spot and correct errors without undue effort.

## Governed university-data insights

**Use it** to explore approved aggregate measures for planning or pilot evaluation. Prefer an existing report for fixed questions. Do not score individual learners.

### Sources and authority

**Flow:** Authorise the question and data scope, resolve an agreed measure, calculate it deterministically and apply disclosure controls. Return the definition, population, freshness and limitations; the data steward or service lead interprets the result.

### Try the prepared example

**Follow along:** In the [research workspace](#/research-workspace), select **Review observations**. Subtract the first reading from the second at each location, then compare your mean with the **1.7** shown. Open **Inspect the prepared code example** to check how it was calculated.

**Look for:** The rows and the calculation are inspectable. The result describes only those readings; a researcher still decides what it means. The demo does not query institutional data or enforce disclosure controls.

### Test before a pilot

**Fallback and evidence:** Withhold results that might identify individuals or use an unagreed measure. Reuse metric contracts, disclosure checks and independently checked benchmark answers. Test small cohorts, changed definitions and wrong denominators.

## What teams can share

An AI factory could maintain common contracts, permission checks, evaluation fixtures, release criteria, monitoring and rollback procedures. Each service team still owns its data access, policy, content, escalation and outcome. Reusing an architecture does not transfer permissions or approvals.

[See the patterns applied to the student lifecycle](#/pattern-library/use-cases).
