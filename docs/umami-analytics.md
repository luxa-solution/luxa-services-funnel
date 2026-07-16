# Umami analytics

Luxa uses one Umami loader in `components/analytics/umami-analytics.tsx`. It loads after hydration in production when the public host and website ID are configured. Umami's native tracker records the initial page view and App Router navigations. Conversion events are sent through the typed client in `lib/analytics/client.ts`.

Development and tests never send analytics. Set `NEXT_PUBLIC_UMAMI_ENABLED=false` to disable a production deployment; the flag is optional and defaults to enabled in production.

## Event catalogue

| Event | Trigger | Anonymous event-specific properties |
|---|---|---|
| `lead_form_started` | First interaction with the audit or quick-start form | `form` |
| `lead_form_step_completed` | A valid step advances, including the final step | `form`, `step`, `step_name`, optional controlled `industry` |
| `lead_form_submitted` | Supabase confirms a durable, idempotent lead row | `form`, `submission_id`, optional controlled `industry` |
| `book_call_clicked` | Platform Audit, book-call page, or calendar CTA | controlled `action`, `placement` |
| `email_clicked` | Any `mailto:` link | `placement` |
| `pricing_cta_clicked` | Audit or calendar CTA clicked from `/pricing` | controlled `cta`, `placement` |
| `case_study_clicked` | Case-studies index or detail link | `placement` |
| `lead_form_validation_failed` | Form validation blocks progress | form step fields, controlled `reason` |
| `lead_form_step_back` | Audit Back button | form step fields |
| `lead_form_abandoned` | An engaged audit form unmounts before success | form step fields; best effort |
| `language_changed` | Locale changes | controlled `from`, `to` |
| `theme_changed` | Theme preference changes | controlled `from`, `to` |

All names are checked against Umami's 50-character limit. Every event also receives: `funnel_version`, `pathname`, `locale`, `direction`, resolved `theme`, `device_category`, and any available sanitized attribution.

`placement` is one of the page regions inferred from the clicked link: `header`, `navigation`, `footer`, `form`, `sidebar`, or `content`.

## Privacy contract

Never send customer email, phone number, full name, company or website values, form messages, medical information, payment details, or any other free text to Umami. Those values belong only in the future CRM/database.

The TypeScript event map exposes controlled conversion properties. A second runtime filter removes keys shaped like sensitive fields. Attribution retains only known UTM fields. `landing_page` stores the pathname without arbitrary query parameters, and external referrers are stripped to their origin so query strings and paths cannot leak PII.

Safe example:

```ts
trackAnalyticsEvent('lead_form_step_completed', {
  ...getAnalyticsContext(locale, resolvedTheme),
  form: 'platform_audit',
  step: 2,
  step_name: 'platform',
  industry: 'education',
});
```

Unsafe properties should never be passed, even though the runtime filter provides defense in depth:

```ts
// Never do this.
window.umami?.track('lead_form_submitted', {
  email: form.email,
  message: form.message,
});
```

## Configuration

```env
NEXT_PUBLIC_UMAMI_HOST_URL=https://analytics.example.com
NEXT_PUBLIC_UMAMI_WEBSITE_ID=<website UUID>
# Optional production kill switch:
NEXT_PUBLIC_UMAMI_ENABLED=true
```

The host should not end in `/`; a trailing slash is normalized if present. Do not place Umami admin or database credentials in this app. `NEXT_PUBLIC_*` variables are embedded into the client bundle during the production build, so changing them on the hosting provider requires a redeploy.

For local production-mode verification, set the same values in `.env.local`, run `npm run build`, then `npm run start`. Analytics intentionally remains disabled under `npm run dev` and tests.

In browser developer tools, the tracker is healthy when `<host>/script.js` returns `200`, `window.umami` is defined, and page loads or navigations send a request to `<host>/api/send`.

## Backend handoff

Both lead forms now persist to Supabase before showing success. `lead_form_submitted` fires only after the server confirms a durable, idempotent row and includes that anonymous database UUID. All actual lead fields remain in Supabase, not Umami. A verified scheduling webhook can later add a separate `meeting_booked` event; clicking the calendar remains `book_call_clicked`.
