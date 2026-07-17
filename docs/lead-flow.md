# Luxa Lead Flow

## Contact Placeholders

- Email: `hello@luxa.example` through `site.contact.email` and `mailtoHref`.
- Scheduling: `https://calendly.com/luxa/consultation` through `site.contact.calendlyUrl`.
- Surfaced in: hero quick-start form, audit success state, booking CTA, book-call page, footer, and direct email actions.

## Conversion Entry Points

1. Hero quick-start form: Name, work email, company or project, and what the visitor needs.
2. Hero direct actions: Schedule a Call and Email Luxa.
3. Full `/audit` form: guided five-step intake for qualified prospects who want to provide more context.
4. Booking CTA: Start Your Audit, View Selected Work, Schedule a Call, and Email Luxa.
5. Book-call page: scheduling bridge with email fallback.

## Homepage Quick-Start Form

Fields:

- Name
- Work email
- Company or project
- What do you need?

Primary CTA:

- Start My Audit

Direct actions:

- Schedule a Call
- Email Luxa

Success state:

- Confirms the details were received.
- Offers Schedule Audit Call.
- Offers Email Luxa Directly.
- Offers Continue to Full Audit.

## Full Audit Form

Five steps, one topic each, progress bar, back/continue navigation, per-step validation, and a polished success state:

1. Your business: name, work email, company, website.
2. What you need: project type, segment, current system status.
3. What is broken: current problems, main operational pain, first improvement.
4. Scope and timing: budget range, timeline, decision stage.
5. Final context: extra details and preferred next step.

Preferred next-step choices:

- Email me first
- Schedule a call
- Send me next steps

## Lead Qualification Flow

1. Confirm the lead needs a custom platform, workflow system, dashboard, LMS, portal, or internal tool.
2. Check vertical fit: education, healthcare training, operations, or SaaS.
3. Qualify urgency through timeline and operational pain.
4. Qualify scope through current tools, desired workflow, and user roles.
5. Qualify commercial fit through budget range and decision readiness.
6. Route qualified leads to booking and unready leads to helpful follow-up guidance.

## Budget And Timeline Options

Budget ranges are guidance only:

- Exploring: needs audit before estimating.
- Starter build: roughly $8k-$15k.
- Focused platform: roughly $15k-$35k.
- Larger platform: $35k+ depending on workflows, integrations, and roles.

Timeline options:

- As soon as possible.
- This quarter.
- Next quarter.
- Researching for later.

## Post-Submit Flow

1. Show a confirmation state with clear next actions.
2. Invite qualified leads to schedule the audit call or email directly.
3. Persist the validated submission to `public.lead_submissions` before showing success.
4. Surface the source row in the protected dashboard directly or through an idempotent CRM projection.
5. Send confirmation email and internal notifications in a future operations phase.
