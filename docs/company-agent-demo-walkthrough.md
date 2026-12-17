# Company Agent Demo Walkthrough

This walkthrough uses three sample local businesses to explain how the company-agent system moves from discovery to implementation planning.

## The Core Idea

The public discovery page is for the client.

The company-agent dashboard is for Highbee.

The system does not secretly build the project the moment a client submits. It turns messy client answers into an internal operating record:

- client profile
- workflow goal
- package recommendation
- pricing range
- missing decisions
- risks
- V1 scope
- delivery milestones
- QA checklist
- proposal draft
- Markdown handoff for implementation

Highbee reviews that record before sending a final quote or starting delivery.

## Demo 1: Rice Bowl Express

Business type: restaurant / food vendor

Client need: capture lunch/catering orders, notify staff, save the request, and send confirmation.

System result:

- Recommended package: Website + Automation Bundle
- Planning range: $1,500-$3,500
- Next agent: Pricing Strategy
- Why: the workflow is focused enough for a normal website plus automation proposal.

Likely implementation:

1. Landing page with menu/order CTA.
2. Structured catering/order request form.
3. Internal notification to owner/staff.
4. Google Sheet order log.
5. Customer confirmation message.
6. QA test with a fake order, missing required fields, notification delivery, and mobile layout.

## Demo 2: BeePrint Studio

Business type: print / branding

Client need: quote/order request automation, Paystack payment link, payment proof, deposit reminders, and AI quote notes.

System result:

- Recommended package: Custom Operations System
- Planning range: $3,500-$10,000+
- Next agent: Project Scoping
- Why: payment proof, refunds, custom quote approval, and AI-assisted quote notes add risk and require deeper scoping.

Likely implementation:

1. Website quote entry point.
2. Quote request form with size, quantity, material, deadline, and upload fields.
3. Request saved to tracking system.
4. Owner notification.
5. Draft quote notes for internal review.
6. Human-approved payment link/reminder process.
7. Strong QA around quote approval, payment wording, refunds, and customer promises.

## Demo 3: Glow Studio

Business type: beauty / wellness

Client need: website plus booking request flow, calendar tracking, customer confirmation, review request, and social approval workflow.

System result:

- Recommended package: Website + Automation Bundle
- Planning range: $1,500-$3,500
- Next agent: Pricing Strategy
- Why: the booking workflow is clear and can launch as a focused V1.

Likely implementation:

1. Website with services, proof, and booking CTA.
2. Booking request form.
3. Google Calendar placeholder or booking log.
4. Staff notification.
5. Customer confirmation.
6. Review request after appointment.
7. Social content approval tracker or process.

## How To Read The Dashboard

The Company Agent dashboard starts with submissions:

- Submissions: all discovery records received.
- Needs Review: records ready for Highbee review.
- Blocked: records missing required information.
- Approved: records where Highbee has approved the proposal.

Open a submission to review:

- Pricing Recommendation: package, range, timeline, deposit rule.
- Orchestrator Routing: which specialist should handle the next step.
- V1 Scope: what should be included first.
- Delivery Milestones: how the work moves from discovery to QA.
- QA Gate: what must pass before launch.
- Proposal Draft: client email starter.
- Discovery Handoff Markdown: full implementation handoff.

## What Implementation Means

Implementation starts after Highbee approves the proposal and the client approves the scope/deposit.

The dashboard does not replace judgement. It keeps the business process organized so Highbee can:

1. avoid guessing,
2. avoid underpricing,
3. avoid overbuilding,
4. keep risky promises under review,
5. turn local-business answers into real delivery tasks.

## Current Supabase State

The app has Supabase environment variables configured, so it is pointed at a Supabase project.

The `company_agent_discoveries` table has not been created in that project yet. Until the SQL migration is applied, submissions fall back to `data/company-agent-discoveries.json` locally.

To make Supabase persistence live, run the `company_agent_discoveries` section of `supabase-migration.sql` in the Supabase SQL Editor for the configured project.
