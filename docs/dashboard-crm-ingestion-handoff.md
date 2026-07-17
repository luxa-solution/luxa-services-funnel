# Dashboard CRM ingestion handoff

## Status

The Luxa funnel already has durable lead ingestion. Both the homepage quick-start form and `/audit` call the server-only `submitLead` action in `app/actions/submit-lead.ts`. That action:

- treats every browser value as untrusted;
- validates and normalizes the complete payload on the server;
- silently discards honeypot submissions;
- rate-limits by an HMAC of the request IP without storing the raw IP;
- inserts into `public.lead_submissions` with an idempotency UUID;
- reports success only after Supabase returns the durable row ID; and
- keeps the Supabase secret key out of the browser.

The action is the funnel's secure submission endpoint. Adding a second public `/api/leads` route would duplicate validation and increase the public attack surface without connecting the dashboard.

The remaining integration is dashboard-side: the dashboard must read or project `public.lead_submissions` into its existing CRM model.

## Recommended architecture: one Supabase source of truth

Use the same Supabase project for the funnel and dashboard:

```text
Browser form
  -> Luxa Server Action
  -> server validation + abuse controls
  -> public.lead_submissions
  -> dashboard server data layer
  -> protected CRM UI
```

Do not send lead PII through Umami, a client-side webhook, URL parameters, or a browser-visible dashboard token. Do not make the dashboard call back into the funnel to fetch records when both apps can use the same database.

Create a separate Supabase secret key for the dashboard backend where possible. Configure it only in the dashboard deployment:

```env
SUPABASE_URL=https://<same-project-ref>.supabase.co
SUPABASE_SECRET_KEY=sb_secret_<dashboard-specific-key>
```

Neither variable should be prefixed with `NEXT_PUBLIC_`. The funnel and dashboard URLs must contain the same Supabase project reference.

## Source contract

The dashboard should treat `public.lead_submissions.id` as the immutable source identifier.

| Funnel column | CRM meaning |
|---|---|
| `id` | Source submission ID; use for idempotency |
| `created_at` | Lead received time |
| `status` | `new`, `contacted`, `qualified`, `won`, `lost`, or `spam` |
| `form_type` | `quick_start` or `platform_audit` |
| `origin` | Entry channel: `website`, `manual`, `import`, or `integration` |
| `full_name` | Contact name |
| `email` | Normalized lowercase email |
| `company` | Company/project name |
| `website` | Optional company URL |
| `project_type` | Requested system type |
| `industry` | Optional controlled vertical |
| `system_status` | Current operating setup |
| `problems` | Prospect's stated problems |
| `improve_first` | First desired improvement |
| `budget` | Guidance range selected in the funnel |
| `timeline` | Delivery timing selected in the funnel |
| `decision_stage` | Buying/approval readiness |
| `context` | Optional additional context |
| `next_step` | Preferred follow-up |
| `attribution` | Sanitized UTM/referrer JSON only |
| `internal_notes` | Private operational notes |
| `created_by` | Authenticated creator; null for website/system ingestion |
| `owner_user_id` | Team member responsible for follow-up; nullable until assigned |

`origin` and `attribution` answer different questions. Use `origin` for the
operational ingestion channel and retain campaign/referrer details only in
`attribution`. Do not infer ownership from `created_by`: a creator and the team
member responsible for follow-up may differ.

Never expose `source_hash`, the Supabase secret, or unrestricted service-role responses to Client Components.

## Dashboard implementation choices

### Choice A: use `lead_submissions` directly

Prefer this when the dashboard's CRM screens can use the funnel table as their lead model. Query it in authenticated Server Components or a server-only data-access module. Perform status and note updates through authenticated Server Actions. This has no sync lag and no duplicate records.

### Choice B: project into an existing CRM table

Use this only when the dashboard already has a materially different canonical CRM schema.

1. Add a nullable `source_submission_id uuid` column to the CRM lead/contact table.
2. Add a unique index on non-null `source_submission_id`.
3. Map funnel fields into the CRM record on the server.
4. Upsert on `source_submission_id`, never only on email.
5. Run a reconciliation import for existing rows before enabling continuous ingestion.
6. Preserve manual CRM records by leaving `source_submission_id` null and marking their source as `manual`.

Email is useful for duplicate suggestions, but it is not a safe ingestion idempotency key: one person can submit multiple audits for different projects.

For continuous ingestion, prefer a server-side reconciliation job that imports every source row not yet represented in the CRM table. A database trigger is acceptable only if the mapping is small, deterministic, and covered by a migration test. The reconciliation path must be safe to run repeatedly.

## Copy-paste implementation prompt for the dashboard repository

Copy everything inside the following block into the dashboard coding session:

```text
Implement automatic Luxa funnel lead ingestion in this dashboard.

Known source contract:
- The separate luxa-funnel app persists completed `platform_audit` forms into `public.lead_submissions` in Supabase. The homepage is the first audit stage and does not create an incomplete row; historical `quick_start` rows can still exist.
- Funnel persistence happens in a Next.js Server Action after server validation, honeypot handling, per-IP rate limiting, and idempotent insertion.
- `public.lead_submissions.id` is the immutable source submission ID.
- The dashboard must use the SAME Supabase project as the funnel. Do not add a second public browser submission endpoint and do not send PII through analytics.

First inspect this dashboard's existing CRM schema, manual lead-creation action, Supabase clients, authentication, RLS policies, migrations, and tests. Then implement the smallest correct integration using this decision order:

1. If the dashboard can use `public.lead_submissions` as its canonical lead model, query it directly from a server-only data-access layer and adapt the CRM list/detail screens to it.
2. If the dashboard already has a different canonical CRM lead/contact table, add an idempotent server-side projection:
   - add `source_submission_id uuid null` referencing `public.lead_submissions(id)` when both tables share the database;
   - add a unique partial index for non-null `source_submission_id`;
   - keep manual records with `source_submission_id = null` and `source = 'manual'`;
   - upsert/import by `source_submission_id`, not email;
   - backfill all existing funnel submissions;
   - add a repeatable reconciliation function/job for missed records.

Use these source mappings:
- id -> source_submission_id
- created_at -> received/created timestamp
- status -> CRM lifecycle status
- form_type -> source form
- origin -> ingestion channel/source category
- full_name -> contact name
- email -> email
- company -> company
- website -> website
- project_type -> requested solution/project type
- industry -> industry/vertical
- system_status -> current system
- problems -> problem summary
- improve_first -> first priority
- budget -> budget range
- timeline -> timeline
- decision_stage -> decision readiness
- context -> additional context
- next_step -> preferred next step
- attribution -> sanitized attribution metadata
- internal_notes -> private notes, if the CRM uses the same source row
- created_by -> record creator/audit actor, if exposed in the CRM
- owner_user_id -> assigned follow-up owner

Security requirements:
- Keep `SUPABASE_SECRET_KEY` server-only; never prefix it with `NEXT_PUBLIC_`.
- Prefer a dashboard-specific `sb_secret_...` key for key rotation/isolation.
- Authenticate and authorize every dashboard mutation independently; Server Actions and Route Handlers are public endpoints from a security perspective.
- Never return `source_hash`, API keys, or unrestricted database records to Client Components.
- Preserve RLS. Secret-key/service-role access may exist only in a server-only admin data layer after dashboard auth checks.
- Validate status, notes, assignment, and other mutation input on the server.

Reliability requirements:
- Ingestion must be idempotent and safe to retry.
- One source submission must create at most one CRM record.
- Do not deduplicate solely by email.
- A failed import must remain discoverable and retryable.
- Order list queries by `created_at desc`, paginate them, and avoid loading the whole table.
- Use UTC timestamps and preserve the original funnel submission time.

Environment requirements:
- Verify the dashboard `SUPABASE_URL` project reference matches the funnel project reference.
- Configure a server-only dashboard secret key in the hosting provider.
- Do not copy the key into source control, documentation values, logs, or browser bundles.

Tests/acceptance criteria:
- An existing funnel row appears in the dashboard after the initial reconciliation.
- A new funnel row appears automatically without manual CRM creation.
- Re-running ingestion creates no duplicate.
- Two submissions from the same email remain two source submissions unless a deliberate CRM relationship links them.
- Manual CRM creation still works and has no `source_submission_id`.
- Unauthorized users cannot list, import, or mutate leads.
- Status/note updates survive refresh and do not overwrite original funnel answers.
- Typecheck, lint, unit/integration tests, and production build pass.

Document the final architecture, migration, environment variables, backfill command, ongoing ingestion mechanism, rollback procedure, and any assumption caused by the existing dashboard schema. Do not invent table names before inspecting the repo.
```

## Separate-database fallback

If the dashboard intentionally uses another database, do not expose a dashboard token to the funnel browser. Implement a server-to-server integration with:

- a durable outbox row written in the same transaction as the lead;
- an authenticated delivery worker;
- an HMAC signature covering timestamp plus raw request body;
- timestamp tolerance and replay protection;
- idempotency using the funnel submission ID;
- retry state, exponential backoff, and a dead-letter/manual replay path; and
- secret rotation with separate current/previous signing secrets.

A fire-and-forget webhook inside the form request is not sufficient because a dashboard outage could lose the only delivery attempt. Until an outbox exists, shared Supabase access is the safer architecture.

## Acceptance checklist

- Funnel and dashboard point to the same Supabase project, or the separate-database fallback is explicitly chosen.
- Existing `lead_submissions` rows are visible/imported.
- New submissions appear without manual CRM entry.
- Reconciliation is idempotent.
- Manual CRM creation still works.
- Dashboard auth gates all reads and mutations.
- Secrets remain server-only.
- No lead PII is sent to Umami.
