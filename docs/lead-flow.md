# Luxa Lead Flow

## Contact placeholders (swap before launch)

- Email: `hello@luxa.example` (exported from `data/site.ts` as `site.contact.email` / `mailtoHref`)
- Scheduling: `https://calendly.com/luxa/consultation` (`site.contact.calendlyUrl`)
- Surfaced in: hero, homepage conversion panel, booking CTA, book-call page, audit success state, footer.

## Conversion entry points

1. **Hero** — Start Your Audit (primary), Schedule a Call (Calendly), quiet mailto link.
2. **Conversion panel** (directly under hero) — "Ready to map the system?" with audit / schedule / email actions. No scrolling required to convert.
3. **Booking CTA** (every route) — audit + case studies, plus schedule/email contact row.
4. **Book-call page** — schedule + email actions with audit-form fallback.

## Audit form (multi-step)

Five steps, one topic each, progress bar, back/continue navigation, per-step validation:

1. **Your business** — name, work email, company, website (optional)
2. **What you need** — project type, segment, current system status
3. **What's broken** — main operational pain (textarea), what to improve first
4. **Scope & timing** — budget range, timeline, decision stage
5. **Final context** — additional context (optional), preferred next step (email / call / next steps)

Success state confirms receipt, echoes the preferred next step, and offers: schedule the call, email Luxa, see what the call covers.

## Lead qualification flow

1. Confirm the lead is seeking a custom platform, workflow system, dashboard, LMS, portal, or internal tool.
2. Check vertical fit: education, healthcare training, operations, or SaaS.
3. Qualify urgency through timeline and operational pain.
4. Qualify scope through current tools, desired workflow, and user roles.
5. Qualify commercial fit through budget range and decision readiness.
6. Route qualified leads to booking and unready leads to a helpful follow-up path.

## Budget and timeline options

Budget ranges should be guidance only:

- Exploring: needs audit before estimating.
- Starter build: roughly $8k-$15k.
- Focused platform: roughly $15k-$35k.
- Larger platform: $35k+ depending on workflows, integrations, and roles.

Timeline options:

- As soon as possible.
- This quarter.
- Next quarter.
- Researching for later.

## Post-submit flow

1. Show a confirmation state with what happens next (implemented in the audit form success panel).
2. Invite qualified leads to schedule the audit call (Calendly placeholder) or email directly.
3. Send confirmation email in a future email phase.
4. Store lead details in a future database or CRM phase.
5. Notify Luxa internally in a future operations phase.

## Future Supabase/email/CRM notes

- Supabase can store audit submissions, qualification status, and source attribution.
- Resend or another email provider can send confirmation and internal notification emails.
- CRM integration should wait until fields and qualification rules are validated.
- Analytics should track route, CTA source, submission, and booking completion once a provider is chosen.
