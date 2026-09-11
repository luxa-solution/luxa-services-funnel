# Luxa Funnel

Next.js funnel for Luxa’s custom dashboards, LMS platforms, internal tools, and SaaS portals. The primary conversion is a Platform Audit.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Configuration

Business-owned values live in one place:

- `data/business.ts`: public email, booking URL, and investment ranges.
- `app/globals.css`: the three brand color primitives and derived theme tokens.
- `data/localized.ts`: shared English and Arabic interface copy.
- `data/localized-marketing.ts`: localized solution, industry, pricing, and case-study content.

Do not repeat contact details, prices, or color literals inside components.

Brand colors:

- Light: `#FBFCFD`
- Teal: `#12BBBB`
- Dark: `#1A1D22`

## Environment

Lead storage:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<server-only secret>
```

Optional production analytics:

```env
NEXT_PUBLIC_UMAMI_HOST_URL=https://analytics.example.com
NEXT_PUBLIC_UMAMI_WEBSITE_ID=<website UUID>
NEXT_PUBLIC_UMAMI_ENABLED=true
```

Never expose the Supabase service-role key with a `NEXT_PUBLIC_` prefix. Analytics must not receive names, emails, companies, form messages, or other lead data.

## Structure

- `app/`: App Router pages, metadata, server actions, and global styles.
- `components/marketing`: reusable funnel UI.
- `components/audit`: Platform Audit flow.
- `components/analytics`: analytics loader and event wiring.
- `data/`: typed business and marketing content.
- `lib/`: locale, theme, validation, analytics, and Supabase access.
- `supabase/migrations`: lead-capture database migrations.

Campaign links are managed by the private Luxa dashboard and resolved here through
`/go/[code]`. See `docs/campaign-link-contract.md` for the shared schema and privacy
boundary. Apply the dashboard-owned campaign migration before publishing short links.

The Platform Audit uses the dashboard-aligned ICP taxonomy documented in
`docs/icp-category-contract.md`. It submits stable values as `icp_category`; internal
disqualification values are not exposed publicly.

## Launch

1. Apply `supabase/migrations` in filename order.
2. Set production environment variables.
3. Run all four checks above.
4. Submit one test audit and confirm one `lead_submissions` row.
5. Test email, booking, theme, language, and primary CTA links.
6. Remove or mark the test lead as spam.

If lead submission fails, verify the migration, deployment logs, Supabase URL, and server-only key.

## Short audit funnel (September 2026)

- Hero: name, email, organisation type, and platform need submit an enquiry in place using shadcn controls. All ten ICP segments plus Other industry are available.
- Booking buttons navigate normally to `/book-call`, which embeds the on-demand scheduler. There is no booking modal. Successful enquiries offer booking with contact details transferred through tab-scoped session storage for up to fifteen minutes; names/emails are not placed in navigation URLs.
- `/audit`: two steps collect need/industry and name/email. Challenge and company/website are optional. Qualification can happen during the call.
- Apply `202609110001_allow_minimal_enquiries.sql` before deploying: the existing `company` column must accept NULL. The private dashboard should display absent qualification as unknown, not disqualified; validate its handling of nullable company values before release.
- `data/business.ts` owns the Calendly URL. It currently points at the account landing page. Replace it with the actual Platform Audit event URL to remove event selection; configure that event to require only name/email beyond the chosen time. No event URL or duration is invented by the app.
- Analytics version `2026-09-hero` distinguishes the redesigned hero and separates `booking_opened`, `booking_completed`, and persisted `lead_form_submitted`. Booking completion comes from a Calendly message whose origin and iframe source are checked. No invitee payload is sent to analytics. Browser completion events do not measure attendance; reconcile attended/qualified calls in the existing sales workflow.
- Test enquiry success against a staging database with the migration applied. Retry and calendar failure paths preserve the page; a direct Calendly link remains available. The app does not create an email-delivery integration or promise a response deadline.

See [homepage design decisions and research](docs/homepage-overhaul.md) for the reference review and measurement plan.
