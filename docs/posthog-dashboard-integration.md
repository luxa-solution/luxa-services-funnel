# Analytics Integration Setup: PostHog Primary, Umami Fallback

This document explains how to connect analytics to the Luxa funnel and how to display that analytics data inside the future dashboard app.

Primary recommendation: PostHog free plan.

Fallback recommendation: self-hosted Umami if you want a fully free, owned analytics stack.

This is a setup and implementation plan. Do not install packages or add credentials until the backend phase starts.

## Why PostHog First

PostHog is the strongest fit for Luxa because it can handle:

- Web analytics
- Custom events
- Funnel analysis
- Path analysis
- Session replay if needed later
- Dashboards and insights
- API access for pulling analytics into the Luxa dashboard
- Future product analytics if the dashboard becomes a product surface

The PostHog free plan is feasible for this funnel at the start. As of the current official pricing page, the free tier includes:

- 1 project
- 1-year data retention
- Unlimited team members
- API access
- 1M analytics events per month
- 5K session recordings per month
- No credit card required

Use Supabase for leads, audit submissions, notes, status, and admin operations. Use PostHog for behavior, attribution, CTA clicks, page views, and funnel drop-off.

## Official References

PostHog:

- Pricing: https://posthog.com/pricing
- Next.js integration: https://posthog.com/docs/libraries/next-js
- API overview: https://posthog.com/docs/api
- Query API: https://posthog.com/docs/api/query
- Insights API: https://posthog.com/docs/api/insights
- Insights guide: https://posthog.com/docs/product-analytics/insights

Umami:

- Introduction: https://docs.umami.is/docs
- Installation: https://docs.umami.is/docs/install
- Collect data: https://docs.umami.is/docs/collect-data
- Track events: https://docs.umami.is/docs/track-events
- API authentication: https://docs.umami.is/docs/api/authentication
- Website stats API: https://docs.umami.is/docs/api/website-stats

## Analytics Goals

Track how visitors move through the funnel:

1. Land on a page.
2. View hero and proof sections.
3. Click a CTA.
4. Submit the homepage quick-start form.
5. Start the full Platform Audit form.
6. Complete audit steps.
7. Submit the full audit.
8. Click Schedule a Call.
9. Click Email Luxa.
10. View Selected Work or pricing before converting.

Display this in the dashboard:

- Visitors by route
- CTA clicks by source
- Quick-start form submissions
- Full audit starts and submissions
- Audit step drop-off
- Schedule and email intent
- Conversion rates
- Top referrers
- UTM campaigns
- Project type, industry, budget, and timeline distributions

## Privacy Rule

Do not send private lead data to analytics.

Allowed analytics properties:

- `lead_id`
- `route`
- `source`
- `cta_label`
- `project_type`
- `industry_segment`
- `budget_range`
- `timeline`
- `decision_stage`
- `submission_type`
- `utm_source`
- `utm_medium`
- `utm_campaign`

Do not send:

- Name
- Email
- Company name
- Website
- Free-text problem details
- Internal notes
- Payment details

Supabase stores identity. Analytics stores behavior.

## PostHog Setup

### 1. Create A Project

1. Create a free PostHog Cloud account.
2. Choose region: US or EU.
3. Create one project for `Luxa Funnel`.
4. Copy the project token.
5. Create a personal API key for dashboard API reads.
6. Copy the project id.

Use one project at first. The free plan currently gives one project.

### 2. Choose Hosts

US Cloud:

```bash
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
POSTHOG_QUERY_HOST=https://us.posthog.com
```

EU Cloud:

```bash
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
POSTHOG_QUERY_HOST=https://eu.posthog.com
```

Public capture endpoints use `*.i.posthog.com`. Private API reads use `*.posthog.com`.

### 3. Add Environment Variables

`.env.local`:

```bash
NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

POSTHOG_PERSONAL_API_KEY=
POSTHOG_PROJECT_ID=
POSTHOG_QUERY_HOST=https://us.posthog.com
```

Deployment provider:

- Add the same variables.
- Keep `POSTHOG_PERSONAL_API_KEY` server-only.
- Never expose personal API keys in client code.

### 4. Install Packages

```bash
npm install posthog-js posthog-node
```

Use `posthog-js` for browser events and `posthog-node` for Server Actions.

### 5. Add App Router Files

Recommended files:

```txt
instrumentation-client.ts
lib/analytics/events.ts
lib/analytics/posthog-client.ts
lib/analytics/posthog-server.ts
lib/analytics/posthog-api.ts
app/api/dashboard/analytics/summary/route.ts
app/api/dashboard/analytics/funnel/route.ts
app/api/dashboard/analytics/routes/route.ts
app/api/dashboard/analytics/sources/route.ts
```

Purpose:

- `instrumentation-client.ts`: initializes PostHog in the browser.
- `events.ts`: central event names and property types.
- `posthog-client.ts`: safe browser tracking helper.
- `posthog-server.ts`: server capture helper for form submissions.
- `posthog-api.ts`: private API wrapper for dashboard reads.
- dashboard routes: server-only analytics endpoints for chart data.

### 6. Browser Initialization

Planned file:

```ts
// instrumentation-client.ts
import posthog from 'posthog-js';

if (process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) {
	posthog.init(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN, {
		api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
		capture_pageview: true,
	});
}
```

Notes:

- `capture_pageview: true` is fine for phase one.
- If route changes are double-counted later, switch to manual pageview tracking.
- Keep the project token public. It is intended for client event capture.

### 7. Browser Event Helper

Planned helper:

```ts
// lib/analytics/posthog-client.ts
'use client';

import posthog from 'posthog-js';
import type { AnalyticsEvent, AnalyticsProperties } from './events';

export function captureClientEvent(
	event: AnalyticsEvent,
	properties?: AnalyticsProperties,
) {
	if (!process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;

	posthog.capture(event, properties);
}
```

Use for CTA clicks, schedule clicks, email clicks, and client-only form step events.

### 8. Server Event Helper

Planned helper:

```ts
// lib/analytics/posthog-server.ts
import { PostHog } from 'posthog-node';
import type { AnalyticsEvent, AnalyticsProperties } from './events';

export async function captureServerEvent({
	distinctId,
	event,
	properties,
}: {
	distinctId: string;
	event: AnalyticsEvent;
	properties?: AnalyticsProperties;
}) {
	if (!process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;

	const posthog = new PostHog(
		process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
		{
			host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
			flushAt: 1,
			flushInterval: 0,
		},
	);

	posthog.capture({
		distinctId,
		event,
		properties,
	});

	await posthog.shutdown();
}
```

Use this after successful Supabase writes in Server Actions.

### 9. Event Type File

Planned file:

```ts
// lib/analytics/events.ts
export type AnalyticsEvent =
	| 'page_viewed'
	| 'cta_clicked'
	| 'schedule_clicked'
	| 'email_clicked'
	| 'selected_work_clicked'
	| 'pricing_clicked'
	| 'lead_quick_start_started'
	| 'lead_quick_start_submitted'
	| 'lead_audit_started'
	| 'lead_audit_step_completed'
	| 'lead_audit_submitted'
	| 'dashboard_viewed'
	| 'lead_status_changed'
	| 'lead_note_added'
	| 'lead_exported';

export type AnalyticsProperties = {
	lead_id?: string;
	route?: string;
	source?: string;
	cta_label?: string;
	project_type?: string;
	industry_segment?: string;
	budget_range?: string;
	timeline?: string;
	decision_stage?: string;
	submission_type?: 'quick_start' | 'full_audit';
	utm_source?: string;
	utm_medium?: string;
	utm_campaign?: string;
	step?: number;
};
```

## PostHog Event Taxonomy

Page and navigation:

- `page_viewed`
- `selected_work_clicked`
- `pricing_clicked`

CTA intent:

- `cta_clicked`
- `schedule_clicked`
- `email_clicked`

Forms:

- `lead_quick_start_started`
- `lead_quick_start_submitted`
- `lead_audit_started`
- `lead_audit_step_completed`
- `lead_audit_submitted`

Dashboard/admin:

- `dashboard_viewed`
- `lead_status_changed`
- `lead_note_added`
- `lead_exported`

## CTA Source Values

Use controlled source strings:

- `home_hero_form`
- `home_hero_schedule`
- `home_hero_email`
- `navbar_audit`
- `footer_audit`
- `booking_cta`
- `pricing_page`
- `selected_work_card`
- `audit_success`
- `book_call_page`
- `solution_page`
- `industry_page`

## Form Tracking Map

Homepage quick-start form:

- First field focus: `lead_quick_start_started`
- Submit success: `lead_quick_start_submitted`
- Schedule click after success: `schedule_clicked`
- Email click after success: `email_clicked`
- Full audit click after success: `cta_clicked`

Full audit form:

- Step 1 shown: `lead_audit_started`
- Continue from each step: `lead_audit_step_completed`
- Final submit success: `lead_audit_submitted`
- Schedule from success state: `schedule_clicked`
- Email from success state: `email_clicked`

## Server Action Capture Examples

Quick-start form:

```ts
await captureServerEvent({
	distinctId: lead.id,
	event: 'lead_quick_start_submitted',
	properties: {
		lead_id: lead.id,
		source: 'home_hero_form',
		project_type: payload.need,
		submission_type: 'quick_start',
	},
});
```

Full audit form:

```ts
await captureServerEvent({
	distinctId: lead.id,
	event: 'lead_audit_submitted',
	properties: {
		lead_id: lead.id,
		source: 'audit_page',
		project_type: payload.projectType,
		industry_segment: payload.segment,
		budget_range: payload.budget,
		timeline: payload.timeline,
		decision_stage: payload.decisionStage,
		submission_type: 'full_audit',
	},
});
```

## PostHog Dashboard API Setup

Do not call PostHog APIs from dashboard Client Components. Use Next.js Route Handlers so the personal API key stays server-only.

Recommended dashboard endpoints:

```txt
GET /api/dashboard/analytics/summary
GET /api/dashboard/analytics/funnel
GET /api/dashboard/analytics/routes
GET /api/dashboard/analytics/sources
GET /api/dashboard/analytics/events
```

Each route handler should:

1. Verify dashboard admin auth.
2. Read date range from search params.
3. Call PostHog with `POSTHOG_PERSONAL_API_KEY`.
4. Normalize the response into dashboard-friendly JSON.
5. Cache where appropriate.

### PostHog API Wrapper

```ts
// lib/analytics/posthog-api.ts
const POSTHOG_QUERY_HOST =
	process.env.POSTHOG_QUERY_HOST ?? 'https://us.posthog.com';

export async function posthogApi<T>(
	path: string,
	init?: RequestInit,
): Promise<T> {
	const key = process.env.POSTHOG_PERSONAL_API_KEY;

	if (!key) {
		throw new Error('Missing POSTHOG_PERSONAL_API_KEY');
	}

	const response = await fetch(`${POSTHOG_QUERY_HOST}${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${key}`,
			'Content-Type': 'application/json',
			...init?.headers,
		},
		next: { revalidate: 300 },
	});

	if (!response.ok) {
		throw new Error(`PostHog API error: ${response.status}`);
	}

	return response.json() as Promise<T>;
}
```

### Option A: Fetch Saved Insights

Create insights in PostHog, then fetch them for your dashboard.

Best for:

- Fast setup
- Designing queries in PostHog UI
- Avoiding complex query JSON in code

Store insight ids in env vars:

```bash
POSTHOG_FUNNEL_INSIGHT_ID=
POSTHOG_TOP_ROUTES_INSIGHT_ID=
POSTHOG_SOURCE_INSIGHT_ID=
```

Dashboard route:

```txt
GET /api/dashboard/analytics/funnel
```

PostHog API target:

```txt
GET /api/projects/:project_id/insights/:insight_id
```

### Option B: Use Query API

Use PostHog Query API once the event taxonomy is stable.

Best for:

- Fully custom dashboard widgets
- Version-controlled queries
- Aggregates by event properties
- SQL-style dashboard reporting

Start with saved insights, then move high-value widgets to Query API.

## PostHog Dashboard Widgets

Summary cards:

- Visitors this week
- CTA clicks this week
- Quick-start submissions
- Full audit submissions
- Schedule clicks
- Email clicks

Funnel card:

1. Homepage viewed
2. CTA clicked
3. Quick-start submitted
4. Full audit submitted
5. Schedule clicked

Breakdowns:

- CTA clicks by source
- Audit submissions by project type
- Audit submissions by industry
- Audit submissions by budget
- Top landing pages
- Top referrers
- UTM campaign performance

Trend charts:

- Daily visitors
- Daily submissions
- Daily schedule clicks
- Daily conversion rate

## PostHog Free Plan Guardrails

To stay comfortable on PostHog free:

- Track meaningful events only.
- Do not track every keystroke.
- Keep session replay disabled at first.
- If session replay is enabled later, sample it carefully.
- Do not send PII.
- Use one project for Luxa.
- Cache dashboard API reads.
- Set billing limits before adding a card.

## PostHog Implementation Checklist

1. Create free PostHog project.
2. Pick US or EU region.
3. Add env vars locally and in deployment.
4. Install `posthog-js` and `posthog-node`.
5. Add `instrumentation-client.ts`.
6. Add typed event helper.
7. Add browser capture helper.
8. Add server capture helper.
9. Add capture calls to Server Actions after Supabase writes.
10. Add client capture to CTA clicks.
11. Create saved insights in PostHog.
12. Add dashboard route handlers for analytics data.
13. Add caching.
14. Review event volume after 30 days.

## Umami Fallback

Use Umami if:

- You want open-source analytics.
- You want to self-host.
- You want the software cost to be zero.
- You only need website analytics, custom events, goals, journeys, funnels, UTM data, and API-backed dashboard widgets.
- You are comfortable maintaining the analytics app and database.

PostHog is still stronger for deeper product analytics, feature flags, session replay, and future experimentation. Umami is excellent if ownership and simplicity matter more.

## Umami Setup Options

### Option A: Umami Cloud

Fastest setup:

1. Create an Umami Cloud account.
2. Add a website for Luxa.
3. Copy the tracking script.
4. Generate an API key for dashboard reads.
5. Add tracking to the Next.js app.

Tradeoff:

- Not fully free beyond the cloud plan limits.
- Less operational work than self-hosting.

### Option B: Self-Hosted Umami

Official install options include:

- Source install
- Docker compose
- Pre-built Docker image
- Kubernetes through a third-party chart

Requirements from Umami docs:

- Node.js 18.18 or newer for source install.
- PostgreSQL 12.14 or newer.
- UTC database timezone is recommended.

#### Docker Compose Quickstart

Umami ships with a Docker compose file that includes the application and PostgreSQL. The official quickstart is:

```bash
docker compose up -d
```

Default local app:

```txt
http://localhost:3000
```

Default credentials:

```txt
username: admin
password: umami
```

Change the default password immediately after first login.

#### Source Install Outline

```bash
npm install -g pnpm
git clone https://github.com/umami-software/umami.git
cd umami
pnpm install
```

Create `.env`:

```bash
DATABASE_URL=postgresql://username:mypassword@localhost:5432/mydb
```

Build and run:

```bash
pnpm build
pnpm start
```

The first build creates the required database tables and default admin login.

For production, run with a process manager such as PM2 or deploy the Docker image behind a reverse proxy.

## Umami Environment Variables For Luxa

If using Umami in the Luxa app, add:

```bash
NEXT_PUBLIC_UMAMI_SRC=https://analytics.example.com/script.js
NEXT_PUBLIC_UMAMI_WEBSITE_ID=
UMAMI_API_URL=https://analytics.example.com
UMAMI_API_KEY=
UMAMI_WEBSITE_ID=
```

For self-hosted API auth using login instead of API key:

```bash
UMAMI_USERNAME=
UMAMI_PASSWORD=
```

Prefer API keys for dashboard reads when using Umami Cloud. For self-hosted Umami, the docs describe `POST /api/auth/login`, then sending `Authorization: Bearer <token>` on API requests.

## Umami Tracking In Next.js

Umami docs recommend using `next/script` for Next.js.

Planned component:

```tsx
// components/analytics/umami-script.tsx
import Script from 'next/script';

export function UmamiScript() {
	if (
		!process.env.NEXT_PUBLIC_UMAMI_SRC ||
		!process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
	) {
		return null;
	}

	return (
		<Script
			defer
			src={process.env.NEXT_PUBLIC_UMAMI_SRC}
			data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
			strategy='afterInteractive'
		/>
	);
}
```

Add it in `app/layout.tsx` inside `<body>` after the navbar or before the footer.

Umami automatically tracks page navigations in single-page apps according to its docs.

## Umami Event Tracking

Umami supports two event methods:

1. Data attributes.
2. JavaScript through `window.umami`.

### Data Attribute Method

For simple CTA tracking:

```tsx
<Button
	data-umami-event='cta_clicked'
	data-umami-event-source='home_hero_form'
	data-umami-event-cta-label='Start My Audit'>
	Start My Audit
</Button>
```

Umami saves data attribute event data as strings.

### JavaScript Method

For dynamic properties:

```ts
declare global {
	interface Window {
		umami?: {
			track: (event: string, data?: Record<string, unknown>) => void;
		};
	}
}

export function captureUmamiEvent(
	event: string,
	data?: Record<string, unknown>,
) {
	window.umami?.track(event, data);
}
```

Use JavaScript tracking for form steps, dynamic project type, budget range, and timeline.

## Umami Event Taxonomy

Use the same event names as PostHog where possible:

- `cta_clicked`
- `schedule_clicked`
- `email_clicked`
- `selected_work_clicked`
- `pricing_clicked`
- `lead_quick_start_started`
- `lead_quick_start_submitted`
- `lead_audit_started`
- `lead_audit_step_completed`
- `lead_audit_submitted`

Keep event names under 50 characters. Umami docs list a 50-character event name limit.

## Umami Dashboard API Setup

Umami website stats endpoints include:

```txt
GET /api/websites/:websiteId/active
GET /api/websites/:websiteId/daterange
GET /api/websites/:websiteId/events/series
GET /api/websites/:websiteId/metrics
GET /api/websites/:websiteId/metrics/expanded
GET /api/websites/:websiteId/pageviews
GET /api/websites/:websiteId/stats
```

Use Next.js Route Handlers as a private proxy:

```txt
GET /api/dashboard/analytics/summary
GET /api/dashboard/analytics/routes
GET /api/dashboard/analytics/events
GET /api/dashboard/analytics/realtime
```

### Umami API Wrapper With API Key

```ts
// lib/analytics/umami-api.ts
const UMAMI_API_URL = process.env.UMAMI_API_URL;

export async function umamiApi<T>(
	path: string,
	init?: RequestInit,
): Promise<T> {
	if (!UMAMI_API_URL) {
		throw new Error('Missing UMAMI_API_URL');
	}

	const key = process.env.UMAMI_API_KEY;

	if (!key) {
		throw new Error('Missing UMAMI_API_KEY');
	}

	const response = await fetch(`${UMAMI_API_URL}${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${key}`,
			Accept: 'application/json',
			...init?.headers,
		},
		next: { revalidate: 300 },
	});

	if (!response.ok) {
		throw new Error(`Umami API error: ${response.status}`);
	}

	return response.json() as Promise<T>;
}
```

### Umami API Wrapper With Self-Hosted Login

Use this only if API keys are not available in the chosen self-hosted setup.

```ts
// lib/analytics/umami-auth.ts
export async function getUmamiToken() {
	const response = await fetch(`${process.env.UMAMI_API_URL}/api/auth/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			username: process.env.UMAMI_USERNAME,
			password: process.env.UMAMI_PASSWORD,
		}),
		cache: 'no-store',
	});

	if (!response.ok) {
		throw new Error('Unable to authenticate with Umami');
	}

	const data = (await response.json()) as { token: string };
	return data.token;
}
```

Cache the token server-side if possible. Do not expose it to the browser.

## Umami Dashboard Widgets

Good first widgets:

- Active visitors
- Visitors over time
- Pageviews over time
- Top pages
- Top referrers
- Top UTM campaigns
- Event counts by event name
- CTA clicks by source
- Audit submissions by event properties

Umami is very good for clean website analytics. Use Supabase for lead details and qualification data.

## Umami Limitations Compared With PostHog

Umami is a strong fallback, but expect tradeoffs:

- Less advanced product analytics than PostHog.
- No built-in feature flags.
- Less mature experiment workflow.
- Dashboard API will likely be simpler but less flexible than PostHog Query API.
- Self-hosting means you own uptime, upgrades, backups, and database health.

Use Umami if the priority is free ownership and privacy. Use PostHog if the priority is analytics depth and faster dashboard iteration.

## Fully Free Supabase-Only Alternative

If both PostHog and Umami are rejected, create your own analytics in Supabase:

Table:

```sql
create table analytics_events (
	id uuid primary key default gen_random_uuid(),
	created_at timestamptz not null default now(),
	event_name text not null,
	route text,
	source text,
	lead_id uuid,
	properties jsonb not null default '{}'::jsonb
);
```

Pros:

- Fully owned.
- No third-party analytics vendor.
- Easy to join with leads.
- No extra hosting if Supabase already exists.

Cons:

- You must build event ingestion.
- You must build bot filtering.
- You must build session logic.
- You must build attribution.
- You must build funnel queries and dashboards.

Only choose this if total ownership matters more than speed.

## Final Recommendation

Start with PostHog free.

Use this order:

1. Supabase for leads and dashboard auth.
2. PostHog free for funnel analytics.
3. Dashboard route handlers that query PostHog server-side.
4. Cache analytics responses.
5. Reassess after 30 days of event volume.

If PostHog free becomes too limiting or vendor dependence is a concern, switch to self-hosted Umami. Keep the event taxonomy stable so the dashboard can adapt with minimal rewrite.
