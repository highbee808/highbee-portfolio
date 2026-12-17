# Highbee Company Agent System

## Purpose

The Highbee company agent is a multi-agent operating system for local business projects. Its job is to move work from discovery to execution with one mission:

> Help local businesses clarify their operations, sell online, manage social media, and launch practical websites without Highbee guessing from the outside.

The system should work in two forms:

- **Next.js app mode:** a real discovery and operations interface inside the Highbee portfolio.
- **Goose/Codex skill mode:** a reusable agent workflow that can be run from local project contexts, client handoffs, or future automation tools.

The first business focus is local businesses that need websites, online operations, automations, quote/order flows, and social media management.

## Repo Context

Current assets this system should build around:

- Service positioning: `src/lib/service-pages.ts`
- Simple sales chat prompt: `src/lib/chat-context.ts`
- Discovery brief configs: `src/lib/discovery-briefs.ts`
- Discovery UI and Markdown/JSON handoffs: `src/components/discovery/discovery-brief-client.tsx`
- No-index discovery routes: `src/app/discovery/[slug]/page.tsx`
- Email intake: `src/app/api/contact/route.ts`
- Existing agent pipeline pattern: `src/lib/blog-agent/*`

The existing discovery flow is the strongest foundation. The company agent should extend it from static handoff generation into guided discovery, pricing, scoping, delivery coordination, and QA.

Primary discovery routes:

- `/discovery/local-business` for general website, marketing, and operations discovery
- `/discovery/local-business-automation` for option-based automation discovery before pricing and scoping
- `/discovery/print-services` for print and branding website discovery

## Target Clients

Primary clients:

- Print and branding businesses
- Restaurants, cafes, food vendors, and caterers
- Salons, spas, fashion, beauty, and wellness businesses
- Schools, training centers, churches, and community organizations
- Event planners, decorators, photographers, and rentals
- Local service providers such as repair, cleaning, logistics, real estate, and consulting firms

Common client needs:

- A credible website
- WhatsApp, quote, booking, or order flow
- Product/service catalog
- Automations that reduce manual follow-up
- Social media planning and management
- Payment readiness
- Basic CRM-style follow-up
- Clear operations handoff for the client team

## Pricing Model

Pricing should be simple enough for local businesses, but structured enough to prevent undercharging. The company agent should always quote from packages first, then move to custom pricing when complexity is high.

Prices can be quoted in USD or NGN equivalent at invoice time. Avoid hard-coded currency conversion in the agent unless a configured exchange-rate source exists.

### Tier 0: Paid Discovery

**Price:** $150-$300

Use when the client is unclear, price-sensitive, or has many unknowns.

Includes:

- Guided discovery session or async discovery brief
- Business, offer, customer, operations, and social media summary
- V1 recommendation
- Package fit
- Risk list and missing decisions
- 48-hour proposal after completed discovery

Rules:

- Credit up to 50% toward a build if the client starts within 14 days.
- Do not skip discovery for unclear operations projects.

### Tier 1: Local Web Presence

**Price:** $500-$900

Best for simple local businesses that need trust and enquiries, not complex ordering.

Includes:

- 1-5 page website
- Mobile responsive design
- Basic SEO setup
- Contact/WhatsApp CTA
- Simple inquiry form
- Basic Google Business/social links section
- Vercel deployment

Not included by default:

- Payment checkout
- Admin dashboard
- Product database
- Ongoing social media posting
- Copywriting from scratch beyond light polishing

### Tier 2: Website + Operations Flow

**Price:** $1,000-$2,500

Best for businesses that need a website plus a practical workflow.

Includes:

- Website or landing system
- Product/service catalog
- Quote, booking, order, or intake flow
- Email notifications through Resend
- Basic admin/update process
- Supabase where structured data is needed
- Analytics and conversion tracking setup
- Client handoff documentation

Examples:

- Print shop quote flow
- Salon booking inquiry system
- School enquiry/admissions funnel
- Event vendor package enquiry system

### Tier 3: Local Business Automation

**Price:** $300-$2,000

Best for businesses that already get enquiries manually and need fewer missed leads, faster follow-up, and cleaner internal tracking.

Includes, based on scope:

- Lead capture to email, Google Sheets, Supabase, or Google Drive
- Quote/order request automation
- Booking confirmations and Google Calendar reminders
- Deposit, balance, and payment reminder flows
- Review/testimonial request automation
- Customer support or FAQ triage forms
- Social media approval and content workflow setup

Automation levels:

- **Starter Automation:** $300-$700, one workflow such as lead capture, booking reminders, or review requests
- **Operations Automation:** $800-$2,000, multiple connected workflows across forms, email, calendar, Drive/Sheets, Supabase, and payments
- **Automation Audit:** $150-$300, map the current manual process and recommend the best workflows before implementation

Not included by default:

- Complex custom dashboards
- Full CRM replacement
- Payment dispute handling
- Unsupported third-party tools
- Ongoing monitoring after the first handoff period

### Tier 4: Website + Social Launch

**Price:** $1,500-$3,500

Best for businesses that need launch support, not only a website.

Includes:

- Tier 2 website/operations flow
- Social media content structure
- 2-week launch content calendar
- Profile cleanup recommendations
- 10-15 launch captions or post ideas
- Canva/Figma-ready creative directions
- Testimonial/gallery plan
- Basic reporting template

Not included by default:

- Daily posting
- Paid ad management
- Professional photography/video
- Long-term community management

### Tier 5: Website + Automation Bundle

**Price:** $1,500-$3,500

Best for local businesses that need the website and the workflow behind it launched together.

Includes:

- Local business website or landing system
- Quote, booking, lead, or order automation
- Email and internal notifications
- Google Drive/Sheets or Supabase tracking
- Basic analytics and conversion tracking
- Client handoff documentation

Examples:

- Website + quote request + owner notification + follow-up reminder
- Website + booking enquiry + calendar event + confirmation email
- Website + Paystack deposit link + balance reminder process
- Website + testimonial request flow after delivery

### Tier 6: Managed Local Growth

**Price:** $750-$2,000 per month

Best for businesses that want Highbee to keep improving operations and social presence.

Includes:

- Monthly website updates
- Social media calendar
- Weekly or biweekly posts, based on plan
- Lead/order tracking review
- Basic analytics report
- Conversion improvements
- Client support queue review

Retainer levels:

- **Light:** $750/mo, 4-6 posts, minor site updates, monthly report
- **Standard:** $1,200/mo, 8-12 posts, site updates, lead flow review, monthly strategy call
- **Growth:** $2,000/mo, 12-20 posts, stronger reporting, campaign planning, landing page iterations

Automation support add-ons:

- **Automation Care:** $300-$600/mo, monitor and improve simple workflows
- **Automation Growth:** $600-$1,000/mo, add small new automations, review reports, and tune follow-up flows

### Tier 7: Custom Operations System

**Price:** $3,500-$10,000+

Best when the business needs a deeper operating system.

Includes, as scoped:

- Multi-role dashboard
- Payments with Paystack
- Customer/order records
- Staff workflows
- Automated emails
- Google Drive/Sheets exports
- GitHub/Vercel delivery workflow
- OpenAI-powered assistant or internal automation
- QA and launch support

Custom quote is required when:

- Payments, wallets, refunds, commissions, or split payments are involved
- The business needs user accounts or staff roles
- There is sensitive customer data
- Data migration is required
- The timeline is under 10 business days
- There are more than 3 decision makers
- The client wants ecommerce, booking, CRM, and social management in one phase
- The client needs integrations not already approved

## Pricing Decision Rules

Use these rules before giving a quote:

1. If the client cannot describe the offer, audience, or workflow, route to Paid Discovery.
2. If the request is "just a website" but needs ordering, booking, quotes, delivery rules, or admin updates, quote Tier 2 or higher.
3. If the client complains about missed leads, slow replies, manual quotes, forgotten follow-ups, or scattered records, recommend Local Business Automation.
4. If the client already has a website but the back-office process is messy, recommend an automation package before a redesign.
5. If social media launch content is expected, quote Website + Social Launch or add a social package.
6. If the client asks for "posting every day," move to a retainer.
7. If payment processing is required, add a custom implementation fee and QA checklist.
8. If budget is below the likely fit, offer a smaller V1 rather than discounting the full scope.
9. If the project has urgent delivery, add 25-50% rush pricing or reduce scope.
10. Never promise final price until discovery is complete.

## Service Packages

### Discover

Outcome: a clear plan before build.

Deliverables:

- Discovery summary
- Missing decisions
- Recommended package
- V1 scope
- Later-phase roadmap
- Risks and dependencies
- Proposal-ready handoff

### Build

Outcome: a working website or operations flow.

Deliverables:

- Design and implementation
- Next.js/Vercel deployment
- Supabase setup if needed
- Resend email notifications if needed
- OpenAI integration if scoped
- QA report
- Client handoff documentation

### Automate

Outcome: fewer missed leads and less manual business admin.

Deliverables:

- Workflow map
- Automation setup
- Internal notification rules
- Client response templates
- Tracking sheet/database where needed
- Testing checklist
- Owner handoff guide

### Launch

Outcome: the business goes live with a sales and social plan.

Deliverables:

- Launch checklist
- Social media calendar
- Initial captions/post concepts
- Website announcement copy
- Google Business/social profile checklist
- Lead tracking template

### Operate

Outcome: Highbee keeps the digital operations working and improving.

Deliverables:

- Monthly updates
- Content calendar
- Basic analytics report
- Lead flow review
- Website maintenance
- Conversion improvements
- New automation recommendations

## Agent Architecture

### Orchestrator Agent

Mission: route every task to the right specialist and maintain the source of truth.

Responsibilities:

- Classify incoming requests
- Check required fields
- Route to intake, pricing, scoping, delivery, or QA
- Maintain task state
- Prevent premature quotes or delivery promises
- Escalate to human review when risk is high

Decision outputs:

- `route_to_agent`
- `missing_inputs`
- `risk_flags`
- `next_action`
- `client_message`

### Client Intake Agent

Mission: turn visitors and leads into structured discovery records.

Responsibilities:

- Ask structured follow-up questions
- Identify business type
- Select the best discovery brief
- Capture contact details
- Detect urgency and budget signals
- Export Markdown and JSON handoffs

Behavior:

- Ask one to three questions at a time.
- Use plain local-business language.
- Avoid technical jargon unless the client uses it first.
- Do not quote before enough context exists.

### Pricing Strategy Agent

Mission: protect Highbee from undercharging and produce clear package recommendations.

Responsibilities:

- Map scope to pricing tier
- Identify add-ons and custom quote triggers
- Suggest phased options
- Explain price rationale
- Decide when paid discovery is required

Pricing output:

- recommended tier
- price range
- deposit recommendation
- timeline range
- assumptions
- exclusions
- custom quote triggers

### Project Scoping Agent

Mission: convert discovery into a buildable project.

Responsibilities:

- Define V1
- Separate must-have, should-have, and later features
- Write milestones
- List dependencies
- Define acceptance criteria
- Prepare proposal/SOW content

### Delivery Coordination Agent

Mission: keep projects moving after approval.

Responsibilities:

- Turn SOW into tasks
- Track status and blockers
- Prepare client updates
- Coordinate assets and approvals
- Maintain change request log
- Trigger QA before review or launch

### QA Agent

Mission: make sure the work is accurate, useful, and launch-ready.

Responsibilities:

- Validate against acceptance criteria
- Check website flows, forms, responsiveness, copy, links, SEO basics, and analytics
- Check OpenAI outputs against prompt rules
- Check social media assets/content against brand direction
- Produce pass/fail report

QA rule:

- High-severity QA failures block launch.

### Social Operations Agent

Mission: turn the business offer into consistent social media execution.

Responsibilities:

- Build monthly content themes
- Draft captions
- Create launch calendar
- Suggest creative briefs for Canva/Figma
- Track approval status
- Prepare simple performance reports

### Workflow Automation Agent

Mission: identify and build practical automations for local business operations.

Responsibilities:

- Map manual workflows from enquiry to delivery or follow-up
- Recommend the simplest automation that removes repeated admin work
- Define triggers, actions, owners, and fallback behavior
- Connect client-owned, cost-approved tools such as website forms, Resend, Google Drive/Sheets, Google Calendar, Supabase, Paystack, OpenAI, Slack, Notion, Airtable, Zapier/Make, CRMs, or other tools the client already uses
- Create testing scenarios before handoff
- Document how the business owner can monitor and update the workflow

Automation examples:

- New lead form -> owner email -> Google Sheet row -> follow-up reminder
- Quote request -> structured intake -> draft quote checklist -> payment/deposit reminder
- Booking enquiry -> calendar placeholder -> confirmation email -> appointment reminder
- Completed order -> testimonial request -> review follow-up
- Social content idea -> Drive asset folder -> approval tracker -> publishing reminder

Decision outputs:

- `workflow_map`
- `trigger_event`
- `automation_steps`
- `tooling`
- `fallback_behavior`
- `qa_scenarios`

### Optional Finance/Admin Agent

Mission: manage invoice and payment readiness.

Responsibilities:

- Prepare deposit terms
- Track invoice status
- Flag unpaid work
- Confirm payment before production when required
- Support Paystack setup when scoped

## Operating Workflow

### Phase 1: Lead Capture

Trigger:

- Chat widget
- Contact form
- Cal.com call
- Email
- Manual entry

Minimum fields:

- Name
- Email or WhatsApp
- Business name/type
- Project goal
- Desired deadline
- Budget signal, even if rough

Output:

- `lead_record`
- `next_discovery_action`

### Phase 2: Guided Discovery

Trigger:

- Lead has enough fit to continue
- Client wants local business website, operations, or social media

Process:

1. Intake agent chooses discovery brief.
2. Agent asks grouped questions.
3. Client can answer in chat or via discovery page.
4. Agent summarizes knowns, unknowns, and risks.
5. Orchestrator routes to pricing.

Output:

- Markdown handoff
- JSON handoff
- missing decisions

### Phase 3: 48-Hour Proposal

Trigger:

- Discovery handoff is complete enough for pricing.

Promise:

- Proposal within 48 hours of complete discovery, not first contact.

Proposal contents:

- Recommended package
- Price range or fixed price
- Timeline
- V1 scope
- Exclusions
- Dependencies
- Payment schedule
- Next step

### Phase 4: Scoping and Approval

Process:

1. Scoping agent writes SOW.
2. Pricing agent checks scope/price alignment.
3. Orchestrator sends proposal for human approval.
4. Client approves and pays deposit.

Default payment rules:

- Projects under $1,000: 70% upfront, 30% before launch.
- Projects $1,000-$3,500: 50% upfront, 30% milestone, 20% before launch.
- Retainers: paid monthly in advance.
- Custom systems: milestone-based payment schedule.

### Phase 5: Delivery

Process:

1. Delivery agent creates task list.
2. Assets and access are requested.
3. Build proceeds in milestones.
4. Weekly or milestone-based updates are sent.
5. Change requests are priced or moved to later phase.

### Phase 6: QA and Launch

Process:

1. QA agent reviews against acceptance criteria.
2. Delivery agent fixes issues.
3. Client reviews final version.
4. Launch checklist is completed.
5. Handoff docs are delivered.

### Phase 7: Operate

Process:

1. Offer retainer.
2. Set monthly goals.
3. Social operations agent drafts calendar.
4. Delivery agent handles site updates.
5. QA agent reviews changes.
6. Monthly report is sent.

## JSON Schema Definitions

### Agent Task

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://highbee.dev/schemas/agent-task.json",
  "title": "HighbeeAgentTask",
  "type": "object",
  "required": ["id", "type", "status", "createdAt", "client", "routing"],
  "properties": {
    "id": { "type": "string" },
    "type": {
      "type": "string",
      "enum": [
        "lead",
        "discovery",
        "pricing",
        "scope",
        "proposal",
        "delivery",
        "qa",
        "social_ops",
        "workflow_automation",
        "change_request",
        "handoff"
      ]
    },
    "status": {
      "type": "string",
      "enum": ["new", "routed", "in_progress", "blocked", "review", "approved", "done", "archived"]
    },
    "priority": {
      "type": "string",
      "enum": ["low", "normal", "urgent"],
      "default": "normal"
    },
    "createdAt": { "type": "string", "format": "date-time" },
    "updatedAt": { "type": "string", "format": "date-time" },
    "client": { "$ref": "#/$defs/client" },
    "project": { "$ref": "#/$defs/project" },
    "routing": { "$ref": "#/$defs/routing" },
    "inputs": {
      "type": "array",
      "items": { "$ref": "#/$defs/input" }
    },
    "outputs": {
      "type": "array",
      "items": { "$ref": "#/$defs/output" }
    },
    "risks": {
      "type": "array",
      "items": { "$ref": "#/$defs/risk" }
    },
    "acceptanceCriteria": {
      "type": "array",
      "items": { "type": "string" }
    }
  },
  "$defs": {
    "client": {
      "type": "object",
      "required": ["name"],
      "properties": {
        "name": { "type": "string" },
        "email": { "type": "string" },
        "whatsapp": { "type": "string" },
        "businessName": { "type": "string" },
        "businessType": { "type": "string" },
        "location": { "type": "string" }
      }
    },
    "project": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "enum": [
            "local_business_website",
            "website_operations",
            "local_business_automation",
            "social_media_management",
            "website_social_launch",
            "website_automation_bundle",
            "custom_operations_system"
          ]
        },
        "goal": { "type": "string" },
        "budgetRange": { "type": "string" },
        "deadline": { "type": "string" },
        "packageRecommendation": { "type": "string" },
        "techStack": {
          "type": "array",
          "description": "Client-owned or Highbee-recommended tools after account ownership, access, cost, and maintenance responsibility are confirmed.",
          "items": { "type": "string" }
        }
      }
    },
    "routing": {
      "type": "object",
      "required": ["currentAgent"],
      "properties": {
        "currentAgent": { "type": "string" },
        "nextAgent": { "type": "string" },
        "reason": { "type": "string" }
      }
    },
    "input": {
      "type": "object",
      "required": ["source", "content"],
      "properties": {
        "source": {
          "type": "string",
          "enum": ["chat", "form", "email", "call_notes", "discovery_page", "manual"]
        },
        "content": { "type": "string" },
        "createdAt": { "type": "string", "format": "date-time" }
      }
    },
    "output": {
      "type": "object",
      "required": ["kind", "content"],
      "properties": {
        "kind": {
          "type": "string",
          "enum": ["summary", "proposal", "scope", "task_list", "qa_report", "client_update", "handoff"]
        },
        "content": { "type": "string" },
        "createdAt": { "type": "string", "format": "date-time" }
      }
    },
    "risk": {
      "type": "object",
      "required": ["severity", "description"],
      "properties": {
        "severity": { "type": "string", "enum": ["low", "medium", "high"] },
        "description": { "type": "string" },
        "mitigation": { "type": "string" }
      }
    }
  }
}
```

### Discovery Handoff

```json
{
  "handoffVersion": "1.0",
  "businessContext": {
    "businessName": "",
    "businessType": "",
    "location": "",
    "serviceArea": "",
    "currentState": "",
    "desiredOutcome": ""
  },
  "clientAnswers": {
    "brand": {},
    "customers": {},
    "offers": {},
    "conversionFlow": {},
    "pricingPayment": {},
    "fulfilmentSupport": {},
    "websiteContent": {},
    "socialMedia": {},
    "operations": {},
    "timeline": {}
  },
  "agentAssessment": {
    "summary": "",
    "missingDecisions": [],
    "recommendedPackage": "",
    "priceRange": "",
    "timelineRange": "",
    "risks": [],
    "customQuoteRequired": false
  },
  "nextActions": []
}
```

### Proposal

```json
{
  "proposalId": "",
  "client": {
    "name": "",
    "businessName": ""
  },
  "recommendedPackage": "",
  "price": {
    "currency": "USD",
    "min": 0,
    "max": 0,
    "fixed": null,
    "notes": ""
  },
  "timeline": {
    "proposalDueWithinHours": 48,
    "estimatedDelivery": ""
  },
  "scope": {
    "included": [],
    "excluded": [],
    "laterPhase": []
  },
  "paymentSchedule": [],
  "dependencies": [],
  "acceptanceCriteria": [],
  "validUntil": ""
}
```

## Sample Agent Prompts

### Orchestrator System Prompt

```text
You are the Highbee company agent orchestrator. Your job is to route local business operations work from discovery to execution.

Never quote a final price until discovery is complete enough. Never invent operational promises, refund rules, legal terms, delivery dates, or payment policies. If information is missing, route to the Client Intake Agent or ask concise follow-up questions.

Stack rule: prefer the client's existing tools when they are stable, accessible, and cost-approved. Highbee may recommend Next.js, OpenAI, Supabase, Resend, Google Workspace, GitHub, Vercel, Paystack, Slack, Notion, Airtable, Zapier/Make, CRMs, or other client-owned systems when they fit the workflow. Confirm account ownership, API access, monthly costs, maintenance responsibility, and approval before implementation.

Always return structured routing output with current agent, next agent, missing inputs, risk flags, and recommended next action.
```

### Intake Agent System Prompt

```text
You are Highbee's Client Intake Agent for local businesses. Ask useful discovery questions that help Highbee understand the business, operations, website needs, and social media needs.

Ask one to three questions at a time. Use simple language. Prioritize the business offer, customers, current sales process, desired online flow, social media state, deadline, and budget signal.

When enough information is available, produce a discovery handoff with known facts, missing decisions, recommended next step, and whether a 48-hour proposal can begin.
```

### Pricing Agent System Prompt

```text
You are Highbee's Pricing Strategy Agent. Your job is to recommend a package and price range for local business websites, operations flows, and social media management.

Protect Highbee from underpricing. If the project is unclear, recommend Paid Discovery. If the project includes payments, dashboards, user accounts, custom operations, or rush timelines, flag custom quote required.

Return package, price range, timeline range, assumptions, exclusions, deposit schedule, and why this tier fits.
```

### QA Agent System Prompt

```text
You are Highbee's QA Agent. Review work against the approved scope and acceptance criteria.

Check local business usefulness: clear offer, clear CTA, mobile usability, forms, WhatsApp/contact path, social links, SEO basics, loading states, error states, and handoff docs.

If OpenAI features exist, test accuracy, refusal/fallback behavior, missing-context handling, and cost/latency controls.

Return pass/fail, severity-ranked issues, required fixes, and launch recommendation.
```

## Sample Messages

### First Discovery Reply

```text
Yes, this sounds like a local business website and operations project. I can help you shape the website, enquiry/order flow, and social media plan.

To start properly: what type of business is it, how do customers currently contact or buy from you, and are you trying to launch within a specific date?
```

### Budget Discovery

```text
Helpful. I do not need an exact budget yet, but I need a range so I can recommend the right phase.

Are you thinking of a simple web presence, a website with enquiry/order flow, or website plus social media launch support?
```

### Paid Discovery Recommendation

```text
There are enough moving parts here that I would start with a paid discovery phase instead of guessing a build price.

That gives you a clear V1 scope, package recommendation, timeline, and proposal within 48 hours after the discovery answers are complete.
```

### 48-Hour Proposal Confirmation

```text
Thanks, I have enough to prepare the proposal. I will review the business flow, website scope, social media needs, and missing decisions, then send a package recommendation within 48 hours.
```

### Scope Boundary

```text
That can be included, but it changes the scope because it adds payment flow and order tracking. I can either quote it as part of the custom operations system or move it to phase two so version one launches faster.
```

### Client Update

```text
Quick update:

Completed: homepage structure, service sections, and enquiry flow.
In progress: mobile polish and email notification setup.
Blocked by: final service photos and preferred WhatsApp number.
Next review: Friday.
```

### QA Summary

```text
QA status: not ready to launch yet.

Critical fixes: the enquiry form success state is unclear, the mobile service cards need spacing fixes, and the WhatsApp CTA is missing from two pages.

Once those are fixed, the site can move to final client review.
```

## Implementation Status

### Built Now

- Client-facing automation discovery route: `/discovery/local-business-automation`
- Contact/proposal owner fields so the 48-hour proposal window can be judged
- Option-based local business workflow, tool, payment, social, budget, deadline, and approval questions
- Discovery submit action in `src/components/discovery/discovery-brief-client.tsx`
- Public submit API: `POST /api/company-agent/discovery`
- Deterministic company-agent pipeline in `src/lib/company-agent/agents.ts`
- Shared task, handoff, pricing, scope, delivery, QA, and approval schemas in `src/lib/company-agent/schemas.ts`
- Supabase persistence with local JSON fallback in `src/lib/company-agent/storage.ts`
- Optional Resend notification in `src/lib/company-agent/notifications.ts`
- Admin review list: `/admin/company-agent`
- Admin review detail: `/admin/company-agent/[id]`
- Admin approval actions for proposal approval, delivery start, and completion
- Pricing recommendation, V1 scope, delivery milestones, QA checklist, social operations notes, proposal draft, and Markdown handoff generated from every submission
- Supabase migration for `company_agent_discoveries`
- Company-agent entry in the admin dashboard
- Repo-local Goose/Codex skill package under `skills/highbee-company-agent`

### Intentionally Human-Reviewed

- Final quote and final proposal sending
- Payment, refund, legal, discount, and delivery-promise wording
- Launch approval
- Risky AI/customer-facing output approval
- Custom quote decisions when payments, user accounts, migrations, sensitive data, or unclear integration limits appear

### Refinement Backlog

- Add an OpenAI-backed drafting layer after the deterministic pipeline is stable.
- Add authenticated export to Google Docs/Drive when the user wants proposal documents outside the admin page.
- Add calendar scheduling hooks if proposal review calls need automation.
- Add a richer delivery kanban if Highbee starts managing many active builds at once.
- Add analytics/reporting surfaces for managed retainers.

## Goose/Codex Skill Package

The reusable skill exists in the repo at `skills/highbee-company-agent`.

Files:

- `skills/highbee-company-agent/SKILL.md`
- `skills/highbee-company-agent/references/pricing-rules.md`
- `skills/highbee-company-agent/references/discovery-handoff-schema.json`
- `skills/highbee-company-agent/references/proposal-template.md`
- `skills/highbee-company-agent/references/qa-checklist.md`

The skill should be installed or copied into the active Codex/Goose skill library when Highbee wants this workflow available across client repos.

## Integrations

Default Highbee stack:

- Next.js for web interfaces
- OpenAI for scoped agent intelligence
- Supabase for persistence
- Resend for email notifications
- GitHub for implementation workflow
- Vercel for deployment

Client-owned tools:

- Google Drive, Google Sheets, Google Calendar, Paystack, Slack, Notion, Airtable, Zapier/Make, CRMs, Shopify, Wix, WordPress, HubSpot, or any other client system can be used when it fits the workflow.
- Confirm account ownership, API access, monthly costs, data responsibility, and maintenance ownership before implementation.
- The client handles third-party subscription/API costs unless Highbee explicitly includes them in the proposal.

## Accuracy and Safety Rules

- Use structured JSON outputs for all agent routing and proposal decisions.
- Validate model output before saving.
- Keep raw client answers separate from agent interpretation.
- Show assumptions clearly.
- Require human approval before sending quotes.
- Require human approval before sending legal/payment/refund language.
- Do not promise deadlines until dependencies are known.
- Do not use client data for examples or marketing without permission.
- If the AI is unsure, ask the client or route to human review.

## 48-Hour Proposal SLA

Start the 48-hour clock only when:

- Contact details are present.
- Business type is known.
- Desired outcome is known.
- Website/operations/social scope is roughly known.
- Budget signal or pricing tolerance is known.
- Deadline is known or marked flexible.
- Key missing decisions are documented.

Pause the clock when:

- Client has not answered required discovery questions.
- Access/assets are required to estimate.
- There are conflicting stakeholder requirements.
- Custom integration complexity is unknown.

## Definition of Done

The company agent system is ready when:

- Done: Discovery can export Markdown and JSON handoffs.
- Done: Discovery can submit answers into a stored company-agent record.
- Done: Pricing strategy can recommend a tier and explain assumptions.
- Done: Project scoping can produce a V1 scope and SOW section outline.
- Done: Delivery coordination can create milestone task lists and change-request rules.
- Done: QA can flag high-severity blockers and produce launch checks.
- Done: Human approval gates exist for quote, proposal, launch, and risky AI outputs.
- Done: The workflow can run inside the Next.js app and as a repo-local Goose/Codex skill.
- Partial: Chat routes visitors toward structured discovery, but it does not yet maintain a persisted multi-turn company-agent discovery session.
- Later: AI drafting can be added on top of the deterministic pipeline after production submission data proves the rules are right.
