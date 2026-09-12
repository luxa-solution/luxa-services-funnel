# Quote requests

The `/pricing` route opens with four required fields: name, email, public organisation segment and platform need. A project note is optional (1,000 characters maximum). Confirmation stays inline; booking is a separate, optional action. No immediate price or automatic appointment is promised.

Public guidance remains available without submitting. The entry panel presents focused improvements from $1.5k, explicitly scoped to an existing workflow or tool with scope and price agreed first. Full-platform ranges remain in an accessible disclosure. Values come from business pricing data; the entry engagement is separate from the new-build tiers. Straight edges and a connected numbered grid follow the existing visual direction.

FAQs across the homepage, quote page and shared bilingual content now focus on starting with a problem, prioritising a budget, retaining useful tools and growing in stages. Answers retain clear scope, pricing and booking expectations.

## Existing lead storage contract

- `form_type`: `quick_start` (preserves the existing database contract).
- `next_step`: `quote_request` (explicit intent for CRM filtering).
- `problems`: the optional project note, otherwise null.
- `pathname`: `/pricing`.
- `industry` and `icp_category`: the canonical public segment.
- `company`: null when absent; no fabricated company or budget.

Analytics uses `form: quote_request` on the existing form events. Names, emails and project notes are not analytics properties. Submission retains server validation, rate limiting and idempotency. No schema migration is required; the connected schema was verified to allow absent company information on September 12, 2026.

Assess qualified enquiries and progression to scoped opportunities alongside form completion. A design change alone cannot establish a conversion uplift.

## Verification

Lint, typecheck, all 53 tests and the production build passed. Browser checks covered English and Arabic mobile widths, both themes, required-field focus and inline confirmation. A real synthetic quote submission through the page was verified in the connected database with the expected intent, note, segment and absent company. Both verification records were removed afterwards; no appointment was booked.
