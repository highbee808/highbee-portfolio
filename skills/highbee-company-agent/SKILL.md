---
name: highbee-company-agent
description: Use when planning, pricing, scoping, delivering, or QAing local business website, automation, operations, and social media projects for Highbee.
---

# Highbee Company Agent

Use this skill when a Highbee local-business lead, discovery handoff, proposal, scope, delivery task, change request, or QA decision needs structured handling.

## Mission

Move local business work from discovery to execution without guessing:

1. Understand the client business and workflow.
2. Identify missing decisions.
3. Route to the right specialist agent.
4. Recommend a package and price range.
5. Draft V1 scope, delivery plan, QA checklist, and client-safe next steps.
6. Require human approval before final quote, proposal, launch, legal/payment/refund language, or risky AI output.

## Workflow

1. Read the discovery handoff, call notes, email, or chat transcript.
2. Extract client, business, workflow, tools, budget, deadline, and approval owner.
3. Check `references/discovery-handoff-schema.json`.
4. Use `references/pricing-rules.md` to recommend tier and package.
5. Route to one of:
   - Orchestrator
   - Client Intake
   - Pricing Strategy
   - Project Scoping
   - Workflow Automation
   - Delivery Coordination
   - QA
   - Social Operations
   - Finance/Admin
6. Produce structured output using the proposal, scope, or QA templates.

## Decision Rules

- If contact, business type, desired outcome, budget signal, or deadline is missing, route to Client Intake.
- If payments, refunds, user accounts, staff roles, migrations, sensitive data, or custom integrations appear, require human review and likely custom quote.
- If the client has missed leads, slow replies, manual quotes, scattered records, or payment follow-up, recommend Local Business Automation.
- If website and automation need to launch together, recommend Website + Automation Bundle.
- If ongoing posting, updates, reporting, or monitoring are requested, recommend a retainer.
- If scope is unclear, recommend Paid Discovery before final pricing.

## Output Format

Return:

- `route_to_agent`
- `missing_inputs`
- `risk_flags`
- `recommended_package`
- `price_range`
- `v1_scope`
- `later_phase`
- `dependencies`
- `qa_checks`
- `human_approval_required`
- `client_message`

Keep client messages short and plain. Keep internal notes explicit about assumptions, risks, and scope boundaries.
