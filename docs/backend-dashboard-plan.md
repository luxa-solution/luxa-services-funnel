# Backend And Dashboard Plan

This document began as the backend brief for turning the Luxa funnel into a Supabase-backed lead system with a private dashboard. Funnel lead persistence and Umami analytics are now implemented. Treat the proposed dashboard schema below as historical planning context and use `docs/dashboard-crm-ingestion-handoff.md` for the current ingestion contract.

## Recommendation

Use Supabase as the source of truth and PostHog as the analytics layer.

Supabase should own lead records, audit submissions, lead status, notes, and dashboard access. Supabase is a full Postgres database, not a thin abstraction, and its SSR guidance supports separate browser and server clients for Next.js Server Components, Server Actions, and Route Handlers.

PostHog is the best analytics choice for this funnel because it supports event capture, funnels, trends, paths, SQL insights, dashboards, and an API for pulling analytics into your own app. Plausible is excellent for privacy-friendly website stats, but it is less useful for a deeper sales dashboard. Vercel Web Analytics is convenient for lightweight traffic reporting, but PostHog is better for full funnel analysis and future product analytics.

Useful official references:

- Supabase database overview: https://supabase.com/docs/guides/database/overview
- Supabase Next.js SSR clients: https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs
- PostHog API overview: https://posthog.com/docs/api
- PostHog insights: https://posthog.com/docs/product-analytics/insights
- Plausible Stats API: https://plausible.io/docs/stats-api
- Vercel Web Analytics: https://vercel.com/docs/analytics

## Architecture

Use this split:

- Server Actions: trusted form submissions and internal dashboard mutations.
- Route Handlers: external webhooks, analytics proxy/cache endpoints, and read-only dashboard API endpoints if needed.
- Supabase Postgres: lead source of truth and dashboard operational data.
- PostHog: behavioral analytics, page events, CTA events, funnel drop-off, and traffic attribution.
- Optional scheduled job later: sync selected PostHog aggregates into Supabase for fast dashboard cards.

Do not send sensitive lead details to PostHog. Store PII in Supabase. Send only event metadata such as route, CTA source, project type, industry, budget range, timeline, and lead id.

## Existing Funnel Inputs

### Homepage Quick-Start Form

Fields:

- `name`
- `email`
- `company_or_project`
- `need`
- implicit source: `home_hero_quick_start`

Server action:

- `submitQuickAuditLead(prevState, formData)`

Responsibilities:

- Validate required fields.
- Validate email format.
- Normalize `need` into a controlled project type.
- Insert or upsert lead by email.
- Create an audit submission record with source `home_hero`.
- Add lead event `quick_start_submitted`.
- Capture PostHog event `lead_quick_start_submitted`.
- Return a success state with the lead id and next actions.

### Full Audit Form

Fields:

- `name`
- `email`
- `company`
- `website`
- `projectType`
- `segment`
- `systemStatus`
- `problems`
- `improveFirst`
- `budget`
- `timeline`
- `decisionStage`
- `context`
- `nextStep`

Server action:

- `submitPlatformAudit(prevState, formData)`

Responsibilities:

- Validate per-step required fields on the server.
- Validate URL only if website is provided.
- Insert or update lead.
- Insert full audit submission.
- Calculate a lightweight qualification score.
- Set lead status to `new` or `qualified` based on score.
- Add lead event `audit_submitted`.
- Capture PostHog event `lead_audit_submitted`.
- Return a success state with preferred next step.

### Book-Call Page

Likely actions:

- `trackScheduleIntent(source)`
- `trackEmailIntent(source)`

These do not need to store a full lead unless an email is known. They should capture intent events and include route/source.

## Server Actions To Build

Place actions near the route or centralize under `app/actions/` once backend phase begins.

Recommended actions:

- `submitQuickAuditLead`
- `submitPlatformAudit`
- `updateLeadStatus`
- `assignLeadOwner`
- `addLeadNote`
- `updateLeadQualification`
- `markLeadContacted`
- `archiveLead`

Rules:

- Validate all action input on the server with a schema library such as Zod.
- Never trust hidden fields for privileged values.
- Use the Supabase server client for database writes.
- Use the Supabase secret key only on the server.
- Return structured states for forms: `{ ok, message, fieldErrors, leadId }`.
- Revalidate dashboard paths after internal mutations.

## Route Handlers To Build

Recommended route handlers:

- `POST /api/webhooks/posthog` for future PostHog webhook events if needed.
- `GET /api/dashboard/analytics/summary` for cached analytics cards.
- `GET /api/dashboard/analytics/funnel` for funnel conversion charts.
- `GET /api/dashboard/leads/export` for CSV export.
- `POST /api/cron/analytics-sync` if analytics snapshots are cached in Supabase.

Use route handlers when:

- An external service must call your app.
- The dashboard needs a JSON endpoint for a chart.
- You need to hide a third-party API key.
- You need scheduled sync or export logic.

Use server actions when:

- A user submits a form in the app.
- A logged-in admin mutates lead data from the dashboard.
- The result should return directly to a React form state.

## Supabase Tables

### `leads`

Core person/company record.

Columns:

- `id uuid primary key`
- `created_at timestamptz`
- `updated_at timestamptz`
- `name text`
- `email text unique`
- `company text`
- `website text`
- `status lead_status`
- `source text`
- `owner_user_id uuid null`
- `last_contacted_at timestamptz null`
- `qualification_score int`

Suggested status enum:

- `new`
- `qualified`
- `contacted`
- `scheduled`
- `proposal_ready`
- `won`
- `lost`
- `archived`

### `audit_submissions`

One row per quick or full audit submission.

Columns:

- `id uuid primary key`
- `lead_id uuid references leads(id)`
- `created_at timestamptz`
- `submission_type text`
- `source text`
- `project_type text`
- `industry_segment text`
- `system_status text`
- `problems text`
- `improve_first text`
- `budget_range text`
- `timeline text`
- `decision_stage text`
- `preferred_next_step text`
- `extra_context text`
- `raw_payload jsonb`

### `lead_events`

Operational event log.

Columns:

- `id uuid primary key`
- `lead_id uuid references leads(id)`
- `created_at timestamptz`
- `event_type text`
- `source text`
- `metadata jsonb`

Examples:

- `quick_start_submitted`
- `audit_submitted`
- `schedule_clicked`
- `email_clicked`
- `status_changed`
- `note_added`
- `proposal_sent`

### `lead_notes`

Internal admin notes.

Columns:

- `id uuid primary key`
- `lead_id uuid references leads(id)`
- `created_at timestamptz`
- `created_by uuid`
- `body text`

### `analytics_snapshots`

Optional cached aggregates for dashboard speed.

Columns:

- `id uuid primary key`
- `date date`
- `metric_key text`
- `dimensions jsonb`
- `value numeric`
- `source text`

Examples:

- `homepage_visitors`
- `audit_starts`
- `audit_submissions`
- `schedule_clicks`
- `email_clicks`
- `selected_work_clicks`
- `hero_form_conversion_rate`

## Dashboard Widgets

Build the first dashboard around business questions, not generic charts.

Lead pipeline:

- New leads
- Qualified leads
- Scheduled calls
- Contacted but unscheduled
- Won/lost/archive counts

Funnel performance:

- Homepage views
- Hero quick-start submissions
- Full audit starts
- Full audit submissions
- Schedule clicks
- Email clicks
- Selected Work clicks

Lead quality:

- Project type breakdown
- Industry breakdown
- Budget range breakdown
- Timeline breakdown
- Decision stage breakdown

Workload:

- Leads awaiting reply
- Leads without owner
- Leads older than 48 hours with no contact
- Recent submissions feed

Source performance:

- Route source
- CTA source
- Referrer
- UTM campaign
- Device category if available

## PostHog Event Taxonomy

Use consistent event names. Suggested names:

- `page_viewed`
- `cta_clicked`
- `lead_quick_start_submitted`
- `lead_audit_started`
- `lead_audit_step_completed`
- `lead_audit_submitted`
- `schedule_clicked`
- `email_clicked`
- `selected_work_clicked`
- `pricing_viewed`

Suggested event properties:

- `route`
- `source`
- `cta_label`
- `project_type`
- `industry_segment`
- `budget_range`
- `timeline`
- `decision_stage`
- `lead_id`
- `utm_source`
- `utm_medium`
- `utm_campaign`

Do not send:

- Full name
- Email
- Company name
- Free-text problem details
- Website if it identifies a private lead

## Analytics Display Strategy

Short term:

- Query Supabase directly for lead and submission metrics.
- Use PostHog inside its own UI for behavior analysis.

Medium term:

- Add dashboard API endpoints that fetch selected PostHog insights server-side.
- Cache those responses in Supabase `analytics_snapshots`.
- Display cached values in the dashboard to avoid rate-limit and latency issues.

Long term:

- Use PostHog for funnel/path analysis and Supabase for CRM-style operating data.
- Keep PII and sales notes in Supabase only.
- Use PostHog ids only as references in dashboard links.

## Why Not Only Supabase Analytics?

Supabase should answer questions about leads, submissions, status, and sales operations. It should not become a full behavioral analytics warehouse unless you want to build and maintain event collection, bot filtering, sessionization, attribution, and funnel analysis yourself.

PostHog already handles the behavioral analytics layer and can expose insight data through APIs. Supabase remains the clean operational database.

## Why Not Plausible Or Vercel Analytics?

Plausible is strong for simple, privacy-friendly website stats and has a Stats API. It is a good choice if you only need traffic, goals, and simple conversions.

Vercel Web Analytics is the lightest option for traffic reporting on a Vercel-hosted site. It is not the best fit if the dashboard needs deeper lead funnel analysis, event properties, paths, cohorts, or product-style reporting.

PostHog is the best fit because Luxa needs both marketing funnel analytics and future product/dashboard analytics.

## First Backend Phase Checklist

1. Install Supabase packages.
2. Add Supabase environment variables.
3. Create server and browser Supabase clients.
4. Create the lead tables and enums.
5. Add `submitQuickAuditLead`.
6. Add `submitPlatformAudit`.
7. Add server validation schemas.
8. Add PostHog capture helper for server-side events.
9. Add dashboard auth and protected dashboard shell.
10. Build dashboard lead list and lead detail views.
11. Add analytics cards from Supabase aggregates.
12. Add PostHog-powered funnel cards once event volume exists.

## Open Decisions Before Implementation

- Will the dashboard use Supabase Auth, or will admin auth be handled by another provider?
- Should a quick-start lead become a full lead immediately, or stay as a lightweight submission until qualified?
- What should count as a qualified lead?
- Who receives lead notifications before CRM/email integrations exist?
- Should analytics be EU or US hosted?
- Should PostHog be cloud-hosted or self-hosted?
