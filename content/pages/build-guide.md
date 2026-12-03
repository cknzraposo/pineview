---
id: build-guide
template: pattern-library
eyebrow: For architects and AI engineers
title: How do I do this?
description: Map each stage of the agentic software factory to Microsoft platform capabilities, with Microsoft Learn how-to guides for architects and AI engineers.
---

Pine View shows the factory cycle using prepared, rules-based examples. This page shows how architects and AI engineers could build the same cycle on the Microsoft platform. Each stage links to the Microsoft Learn guide to start with.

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
