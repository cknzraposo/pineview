---
name: microsoft-capability-mapping
description: Map a problem or transformation hill's platform requirement to a specific Microsoft capability, verify the claim against current official documentation using the Microsoft Learn MCP server, and produce an evaluation plan with a decision on whether it meets the requirement. Use after a problem or hill names a platform need and before committing to a specific Microsoft product in a design or proposal. Works in any domain, not only higher education. Requires an MCP client connected to the Microsoft Learn MCP server; this skill does not work from training data alone.
---

# Map a requirement to a Microsoft capability, then verify it

Use this skill once a problem statement or transformation hill has named a platform requirement (for example, "ground a response in approved institutional policy" or "let an agent act under its own identity with least privilege") and a team wants to know which Microsoft capability, if any, actually meets it. The output is a requirement-to-capability mapping with every product claim checked against current official documentation, not training data, plus an evaluation plan a team can run before committing.

**This skill needs tool access to query Microsoft Learn, not just a language model.** Connect the Microsoft Learn MCP server first (`https://learn.microsoft.com/api/mcp`, streamable HTTP, no authentication required, no cost). In VS Code or another MCP-aware harness, add it to your MCP configuration:

```json
{
  "servers": {
    "microsoft-learn": {
      "type": "http",
      "url": "https://learn.microsoft.com/api/mcp"
    }
  }
}
```

If your harness cannot discover or call MCP tools, stop here and say so. A fluent-sounding answer produced without querying the server is exactly the failure mode this skill exists to prevent: never answer a product, licensing, availability or configuration question from memory alone.

## Why verification-first, not capability-first

Start from the requirement, never from a product name someone already has in mind. "We want to use Copilot Studio" is a solution looking for a justification; "learners need a cited answer grounded in approved content, with no answer given when no source matches" is a requirement a capability must earn its place against. If a capability does not address a stated requirement, do not include it, regardless of how well-known or strategically important it is.

## Workflow

1. **State the requirement in plain language, with no product name in it.** What must the platform do, for whom, under what constraint? If the requirement came from a transformation hill's "Platform" section or a human-agent-responsibility-model's "Context and knowledge" / "Permitted actions" fields, carry it forward rather than rewriting it.
2. **List the claims you would need to make to recommend a capability.** Before searching, write out what you'd need to confirm: does the product do this at all; is it included at the assumed licence tier or audience; does it require a separate add-on; does it incur consumption-based cost; is it generally available, in preview, or deprecated; what configuration or prerequisite does it assume. Searching without a claim list in hand produces a vague summary instead of a checkable answer.
3. **Query the Microsoft Learn MCP server for each claim category separately.** Do not run one broad search and treat it as sufficient evidence. Issue focused queries, for example: `<product> <specific feature> overview`, `<product> service description`, `<product> licensing requirements`, `<product> generally available OR preview`. Fetch the full page for anything load-bearing to the recommendation, not just the search snippet.
4. **Classify every claim using exactly these labels**, each with the source title, URL and the date you checked it:
   - **Included** - explicitly documented as included for the stated licence tier and audience.
   - **Conditional** - included only when prerequisites, configuration, region or another condition is met; state the condition.
   - **Add-on** - requires a separate licence, product or capacity beyond the assumed base tier.
   - **Consumption-based** - incurs usage-based charges, separate from subscription licensing.
   - **Customer-provided** - depends on a system, licence or service the customer must already have.
   - **Preview** - documented as preview, beta or non-GA; no service-level agreement; not recommended for production use until this changes.
   - **Unverified** - no current authoritative documentation found after a genuine search attempt.
   - **Not included / not supported** - authoritative evidence indicates the capability does not do what was asked, or the assumed tier excludes it.
5. **Separate "can the product do this" from "does our audience have it."** A product can technically support a capability without the organisation's assumed licence tier, agreement or user population being entitled to use it. Answer both questions for every capability, not just the first.
6. **Write the evaluation plan.** For the capability (or capabilities) that pass classification as Included or Conditional, state: what to test first with the smallest viable configuration, what evidence would confirm it actually meets the requirement in practice (not just on paper), what the simplest non-Microsoft or no-code alternative is for comparison, and what would disqualify this option (cost per outcome too high, consequential decision delegated without a human check, data residency or access-control gap, dependency the organisation does not control).
7. **Make the decision explicit.** State whether a capability meets the requirement, meets it conditionally (name the condition), does not meet it, or remains unverified pending further search. Do not round an "unverified" or "conditional" finding up to "yes" for the sake of a cleaner recommendation.

If the Microsoft Learn MCP server returns no relevant result for a claim after a genuine search attempt with varied query phrasing, record it as **unverified**, not as a confirmed capability and not as a denial. Recheck a conditional or preview claim before relying on it again; preview status and licensing terms change.

## Output

Return these headings, in order:

1. **Requirement:** The plain-language platform requirement, with no product name.
2. **Candidate capabilities considered:** Every product or feature actually queried, including ones later ruled out, so the reader can see the search was not one-sided.
3. **Claim table:** One row per material claim: capability, claim, classification (from the list above), source title, source URL, date checked, and any condition.
4. **Entitlement check:** For each capability classified Included or Conditional, state explicitly whether the organisation's assumed licence tier, agreement and audience actually include it, separate from whether the product can technically do it.
5. **Evaluation plan:** What to test, what would confirm success, the simplest alternative to compare against, and what would disqualify the option.
6. **Decision:** Meets the requirement / meets it conditionally (state the condition) / does not meet it / unverified, with the reasoning in one or two sentences.

## Check the output

- Does every material claim have a source title, URL and a checked date, not just a general reference to "Microsoft documentation"?
- Is "the product can do this" kept separate from "our licence includes this"?
- Would a reader be able to tell, for each capability, whether it is live, preview, an add-on, or unverified?
- Is at least one non-Microsoft or no-code alternative named for comparison, even if a Microsoft capability is ultimately recommended?
- Did the search actually query the Microsoft Learn MCP server, or was any claim answered from memory? If the latter, say so and mark it unverified rather than presenting it as checked.

## Example: grounding a drafted reply in approved policy

**Input:** "We want staff to get a drafted reply to a course-change request, grounded in our current policy, with a citation. What Microsoft capability would do this, and is it something our Microsoft 365 Education tenant already has?"

- **Requirement:** Given an approved policy source, produce a drafted reply with a citation to the specific policy clause used; refuse to draft when no clause matches rather than guessing.
- **Candidate capabilities considered:** Microsoft Copilot Studio knowledge sources, Microsoft 365 Copilot with a connected data source, Foundry Agent Service with Foundry IQ.
- **Claim table (abridged, illustrative structure only, not a current result):**
  | Capability | Claim | Classification | Source | Checked |
  |---|---|---|---|---|
  | Copilot Studio knowledge sources | Configured knowledge sources can ground agent responses in enterprise material | Conditional | learn.microsoft.com/microsoft-copilot-studio/knowledge-copilot-studio | query the MCP server for the current date and confirm authentication/source-limit conditions |
  | Foundry IQ | Knowledge bases can provide cited, permission-aware responses | Conditional | learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq | confirm preview status and supported source types at query time |
- **Entitlement check:** Confirm separately whether the institution's Microsoft 365 Education tier includes Copilot Studio authoring rights for the staff population, and whether Foundry access requires a separate Azure subscription outside the education agreement; a product capability existing does not mean the current tenant can use it without further licensing.
- **Evaluation plan:** Test with a small, representative set of policy clauses and ten invented requests. Confirm every drafted reply shows its exact source clause and that a no-match case produces an explicit "no clause found" result rather than an invented answer. Compare against a maintained, searchable policy index with no drafting assistance as the simpler alternative. Disqualify if the tool ever drafts a reply with no retrievable source, or if cost per correctly resolved request exceeds the value of the time saved once review effort is included.
- **Decision:** Conditional. The capability can plausibly meet the requirement, but entitlement, exact source-connector support and current preview status must be confirmed against live documentation before recommending it; do not present this as confirmed until those three claims return an Included or Conditional classification with current sources, not Unverified.

**Why it works:** It never answers the licensing question from memory, keeps "can do it" separate from "we're entitled to it," and ends with a decision that is honestly conditional rather than a confident yes built on an assumption.
