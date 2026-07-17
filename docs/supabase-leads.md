# Supabase lead persistence

Completed Luxa audits persist through the server action in `app/actions/submit-lead.ts`.
The homepage's four-field entry form is the first stage of that audit: it keeps a
validated, session-scoped draft in the browser, carries the answers into `/audit`,
and does not create an incomplete database row.

- Homepage: name, email, company, and project type draft
- `/audit`: completed `platform_audit` submission

The browser never receives the Supabase service-role key and never writes directly to Supabase. The action validates every field, applies abuse controls, and calls the server-only REST data layer in `lib/supabase/admin.ts`. The forms show success and emit `lead_form_submitted` only after Supabase returns a durable row ID.

This means the funnel submission endpoint and durable persistence layer are complete. Automatic CRM visibility is a dashboard-side concern: the dashboard should use the same Supabase project and read `public.lead_submissions`, or idempotently project each row into its existing CRM model. See `docs/dashboard-crm-ingestion-handoff.md`.

## Launch setup

1. Open the Supabase project SQL Editor.
2. Apply the SQL files in `supabase/migrations` in filename order. The first creates the funnel table; the follow-up adds lead origin, creator, and owner metadata.
3. Confirm `public.lead_submissions` appears in Table Editor.
4. Configure these variables in the production deployment:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
SUPABASE_SERVICE_ROLE_KEY=<sb_secret key or legacy service-role JWT>
```

Use the project root URL when possible. The server also normalizes a legacy value ending in `/rest/v1/`, but the root form is clearer and works with future Supabase clients.

5. Redeploy after setting or changing environment variables.
6. Start one test lead on the homepage, finish it in `/audit`, and confirm one complete row exists.
7. Delete or mark the test rows as `spam` before launch reporting begins.

The anon key is retained for future authenticated/browser Supabase features but is not used for public lead writes. Never prefix the server secret with `NEXT_PUBLIC_`. New opaque `sb_secret_...` keys are sent through the `apikey` header only; legacy JWT service-role keys also receive the bearer authorization header they require.

## Data model

`lead_submissions` stores contact details, the complete audit answers, form type, locale, controlled attribution, lifecycle status, internal notes, ingestion origin, creator, and follow-up owner. `origin` records whether a lead entered through the website, manual creation, import, or an integration; campaign and referrer details remain in `attribution`. The primary key returned to the browser is safe to attach to anonymous Umami conversion events.

Row Level Security is enabled, and `anon` and `authenticated` receive no table privileges. Only server-side service-role requests can read or write leads until a separately authenticated dashboard policy is designed.

Useful launch queries:

```sql
select id, created_at, form_type, origin, status, owner_user_id,
  full_name, email, company
from public.lead_submissions
order by created_at desc;
```

```sql
update public.lead_submissions
set status = 'contacted'
where id = '<lead UUID>';
```

## Reliability and abuse controls

- Server validation is independent from browser validation.
- Text and URL fields have explicit length/protocol limits.
- Each browser submission gets a UUID idempotency key. Retrying after a network failure cannot create duplicate rows.
- A hidden honeypot silently discards basic bot submissions.
- At most five real submissions per hashed IP are accepted in ten minutes.
- Raw IP addresses are never stored. The server uses an HMAC keyed by the service-role secret.
- Supabase requests time out rather than leaving the UI pending forever.
- Failed submissions preserve every answer and show a retryable error.
- Logs contain a generated request ID but never the submitted lead data.

## Operational notes

This implementation is lead capture, not a complete CRM UI. Until the protected dashboard consumes `public.lead_submissions`, review and update leads through Supabase Table Editor. Email notifications remain a separate launch task; the database remains the source of truth.

If a form returns the generic retry message at launch, check deployment logs for `[lead:<request-id>]`, confirm the migration ran, verify the server-only key, and ensure the Supabase project is not paused.
