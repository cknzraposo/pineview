---
id: build-guide
template: pattern-library
eyebrow: From service value to implementation
title: How do I do this?
description: See what Microsoft could contribute to a university service, what the university would still own and how to decide whether the investment is worthwhile.
---

## Microsoft, how would you help us do this?

For a university CEO, CIO or CTO, the conversation with Microsoft starts with the decision facing the institution. You might ask, “Where could we improve the student experience across faculties?”, “Can we do this with the platforms we already fund?” or “What would convince us that an approach is safe to use in a second service?”

Bring one service that matters to your university. Ask Microsoft’s technical team to work through it with your service owner, architect and AI engineering lead: **what would change for people, what could we reuse, what would Microsoft add, and what would remain ours to decide?** Leave with an option you can test against today’s service and a reason to proceed, change direction or stop.

Registry is one worked example of [Microsoft’s Frontier Transformation](https://www.microsoft.com/en-us/ai/frontier-transformation) in a university setting. If a learner asks to change course, could an officer give the right next step with fewer hand-offs if the relevant policy arrived with a draft reply? The officer still checks the advice and handles exceptions. Another faculty could reuse the review method, not the case records or permissions. [Try the routine request and the exception in the Registry demo](https://cknzraposo.github.io/pineview/#/registry). Its responses are prepared; it does not run a connected Microsoft service or measure a benefit.

### What to ask Microsoft to show

1. **Where would a change make a difference?** Walk through two invented requests with the Registry service owner. If clearer wording solves the problem, use a maintained template. If requests reach the wrong team, fix routing in the existing case system. Investigate assisted drafting only if finding and applying policy still causes delays or rework.
2. **What would Microsoft add, and where must its role end?** For an illustrative Microsoft option, [Copilot Studio knowledge sources](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio) can ground a response in configured material, and a [workflow review gate](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop) can pause for a person on the supported Microsoft Copilot harness. Ask to see which policy was used, what happens when it is missing, and where the workflow stops. The university still owns the policy version, authority to read a case, reviewer and official decision. Keep case records in the existing system; give the experiment no send or write tool. Check source authentication, tenant fit and commercial terms before choosing this option.
3. **What evidence would change our investment decision?** Use the same mix of routine and exception requests for the template, the existing workflow and the Microsoft-assisted option. For a routine request, a reviewer must find the policy that supports the next step. For late information or a missing policy, expect a staffed hand-off, not an invented ruling. Measure correct next steps, repeat contacts, total handling time **including review and rework**, and cost per correctly resolved request including unsuccessful attempts. Separate setup, source upkeep, staff time and any platform charges; time released is not automatically cash saved.

### The decision to take away

Ask your Microsoft account or delivery team for **a capability map, a comparison on the same cases and the assumptions that could change the decision**. Use the [decision and test record](#/pattern-library/decision-guide) to agree the target and who can stop the experiment. Keep the existing workflow if it performs as well. Stop or redesign if policy cannot be verified, an exception bypasses a person or review merely shifts work to another team. Only the university can authorise a pilot. The illustrative handling times in the Registry case are not Microsoft results or a forecast.

## Apply the guide to a Registry request

For the architect or engineer taking that decision forward: [rehearse “prepare but do not send”](#/learn), then inspect the [human-reviewed workflow](#/pattern-library/patterns/human-reviewed-workflow). A citation is not an access check. Approval applies to the actual version reviewed; a changed source or draft needs fresh review. Before any live trial, show how staff can return to the manual route. Use the Microsoft Learn references below for the capabilities your design needs, not as a required stack.

## How to read this guide

- **Capabilities to evaluate, not entitlements.** Nothing here confirms that a product is licensed, deployed or available to your institution. Check the linked prerequisites, regions, roles and commercial terms with your own Microsoft team before you commit.
- **Preview is labelled.** Preview features have no service-level agreement and are not recommended for production workloads. Recheck status before you plan around them.
- **Pine View is not connected.** None of these services is used by this site. The [source register](https://github.com/cknzraposo/pineview/blob/master/docs/source-register.md) records each source and the date it was checked.
- **Start with the problem.** Frame the need and a simpler option first. Use the [problem-statement skill](https://github.com/cknzraposo/pineview/blob/master/.github/skills/problem-statement/SKILL.md) and the [decision guide](#/pattern-library/decision-guide) before you choose a platform.

## Choose how to build the agent

- **Low-code with makers and service teams.** [Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) is a graphical, low-code studio for building agents and workflows, connecting them to organisational data and publishing them to channels people already use. For approvals, see [human-in-the-loop gates](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop), which apply to the Microsoft Copilot harness.
- **Managed agents in Azure.** [Foundry Agent Service](https://learn.microsoft.com/azure/foundry/agents/overview) is a managed platform for building, deploying and scaling agents. Start with a prompt agent defined by instructions, a model and tools. Move to a hosted agent when you need your own code in a container. Defining prompt agents with the SDK or REST API lets them sit in CI/CD.
- **Pro-code orchestration.** [Microsoft Agent Framework](https://learn.microsoft.com/agent-framework/overview/) is the successor to Semantic Kernel and AutoGen. It provides agents, graph-based workflows for explicit multi-agent orchestration, middleware and telemetry. The Go version is in preview. Its own guidance applies here too: if a function can do the task, write the function instead of using an agent.

## Give each agent an identity and least privilege

Factory stage: **choose approved data and permissions**.

- [Microsoft Entra Agent ID](https://learn.microsoft.com/entra/agent-id/what-is-microsoft-entra-agent-id) provides agent identities created from blueprints, so policies apply consistently across many agents. It works with Microsoft and non-Microsoft agents.
- Agent ID is available to all Microsoft Entra customers. Extending Entra security features such as Conditional Access to agents requires Microsoft Agent 365, which has its own licensing conditions. Confirm these before you plan.
- Admins can find, disable and assign owners and sponsors through [Manage agent identities](https://learn.microsoft.com/entra/agent-id/manage-agent-identities-admin). Creating an agent identity in the admin centre is marked preview.

## Ground the agent in approved knowledge and tools

Factory stage: **connect approved knowledge and tools**.

- [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) lets several agents share a knowledge base that returns permission-aware answers with citations. Some features are generally available and some are in preview, depending on the API version.
- To call approved systems, [connect agents to Model Context Protocol servers](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/model-context-protocol). Restrict the allowed tools and keep approval on for actions that change records.
- Protect student and staff data with [Microsoft Purview for AI agents](https://learn.microsoft.com/purview/ai-agents). Developers can [add Purview policies to Foundry or custom AI apps](https://learn.microsoft.com/purview/developer/secure-ai-with-purview), including through Agent Framework middleware. Some capabilities may need pay-as-you-go billing.

## Set guardrails before anyone uses it

Factory stage: **build with controls**.

- [Foundry guardrails](https://learn.microsoft.com/azure/foundry/guardrails/guardrails-overview) are named sets of controls. They detect a risk at a chosen point and act on it. Agent guardrails for content safety are in preview, and so are checks on tool calls and tool responses.
- An agent's guardrail fully overrides the guardrail on its model. Assign one to each agent deliberately, and [test it in the playground](https://learn.microsoft.com/azure/foundry/guardrails/how-to-create-guardrails) before production.
- Hosted agents can also restrict outbound network calls with egress controls.

## Evaluate against a threshold you agreed in advance

Factory stage: **evaluate**.

- [Evaluate your agents](https://learn.microsoft.com/azure/foundry/observability/how-to/evaluate-agent) for quality, safety and task adherence before release. Set an acceptance threshold first, using the same success measures as your [decision and test record](#/pattern-library/decision-guide).
- [Run evaluations in a GitHub Action](https://learn.microsoft.com/azure/foundry/how-to/evaluation-github-action) so every pull request is checked, as Pine View's build check does for this site. This action is in preview.
- After release, set up [continuous evaluation](https://learn.microsoft.com/azure/foundry/observability/how-to/continuous-scheduled-evaluation) to catch drift.

## Approve and publish to where people work

Factory stage: **approve and publish**.

- [Publish a Foundry agent to Microsoft 365 Copilot and Teams](https://learn.microsoft.com/azure/foundry/agents/how-to/publish-copilot). Publishing to "Just you" suits pilots. Publishing to "People in your organisation" requires approval by a Microsoft 365 admin, which provides a natural human approval step.
- Publish a stable endpoint and pin the agent version deliberately. Before publishing, check that data processed by Microsoft 365 and Teams meets your compliance and residency requirements.

## Observe every run

Factory stage: **observe**.

- [Set up tracing in Foundry](https://learn.microsoft.com/azure/foundry/observability/how-to/trace-agent-setup) by connecting Application Insights. Server-side tracing works without code changes and is generally available for prompt, hosted and external agents. Tracing for workflow agents is in preview.
- Traces can capture prompts and tool results. Keep secrets and personal data out of them, and apply the same access controls and retention as your other production logs.
- [Manage agents at scale with Foundry Control Plane](https://learn.microsoft.com/azure/foundry/control-plane/how-to-manage-agents) to see your agent inventory, policy results, errors, token use and estimated cost across projects.

## Measure, then improve or retire

Factory stage: **measure and decide**.

- Compare the measured results with the baseline and threshold in your decision record. Decide whether to scale, refine or stop.
- Plan governance across the whole portfolio with the Cloud Adoption Framework guidance on [AI strategy](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/strategy), [governance](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/govern) and [architecture](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/ready).
- Save what you learned as a reusable pattern, control or test case for the next cycle. That is what makes it a factory rather than a series of pilots.

## Help improve this guide

Product names, status and conditions change often. If a link or status is out of date, [open an issue](https://github.com/cknzraposo/pineview/issues) or propose a change through the [GitHub collaboration guide](https://github.com/cknzraposo/pineview/blob/master/docs/github-collaboration-guide.md).
