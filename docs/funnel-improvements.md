# Luxa funnel improvements

This branch is based on upstream main at 8a9bbb2. It preserves existing enquiry submission, server actions, Supabase persistence, campaign attribution, booking embeds, Arabic/RTL and theme controls.

The homepage moves from a form-led hero into problem recognition, outcomes, operating environments, six selected projects, the audit approach, investment guidance, and a closing audit action. The hero and closing section have one primary action: Book a Platform Audit. The enquiry form remains at /audit; the hero does not duplicate it.

## Evidence

Selected projects: Luxa Growth & Sales Workspace, Refil, Rawdah Kids, Teverse, Al Muwahhid Concept, and Markazul Bayaan. The existing internal workspace provides operational proof alongside the five requested projects. Existing substantive case-study routes remain accessible and are included in the sitemap.

Seven supplied screenshot copies were resized to at most 1600px and encoded as WebP (about 416 KB combined). Originals under public/images/temp remain local. Refil is ongoing and its app previews are labelled as launch-page previews. Teverse is a cloud consultancy website. Al Muwahhid does not claim future CMS functionality. Markazul Bayaan has an explicit image placeholder.

Project copy and interface labels support English and Arabic. Mobile previews use a consistent 4:3 crop with a link to the full-size image; desktop uses 2:1. Below-the-fold media is lazy loaded.

## SEO and publishing

NEXT_PUBLIC_SITE_URL defaults to https://luxa-funnel.vercel.app. When the custom domain is renewed and routing is confirmed, set it to https://www.luxasolution.com. The business URL, canonical URLs, social metadata, structured data, robots and sitemap follow that value. Contact and booking details continue to come from data/business.ts.

Pages share titles, descriptions, Open Graph/Twitter cards and canonicals. Organization, WebSite, Service and project breadcrumb schemas describe only existing content. Solution redirects to the consolidated /solutions page remain intact.

## Measurement

The existing Umami provider and event names remain in use:

- hero_cta_clicked: primary audit action and secondary hero work link.
- book_call_clicked: audit and scheduling navigation.
- case_study_clicked: project context, screenshot or live-site link. Optional project_slug and interaction (context, screenshot, live_site) describe selected work.
- solution_cta_clicked: consolidated solution links as well as detail links.
- industry_navigation: contextual industry link, with industry_slug.
- lead_form_started, lead_form_step_completed, lead_form_step_back, lead_form_validation_failed, lead_form_submitted, lead_form_abandoned: the existing enquiry journey.
- booking_opened and booking_completed: the existing scheduler flow.

No form values or arbitrary destination URLs are added to analytics. Property allowlists and privacy filtering remain in force. The tests cover removal of private and URL-shaped values from project events.

## Scope

New default visitors see the light theme. Saved dark/system preferences and theme switching are preserved. Square corners, shared visual hierarchy classes and quiet editorial geometry remain. Decorative glows, glass surfaces, pointer-following effects and delayed reading transitions were reduced. Existing pricing, legal/contact navigation and the real enquiry/booking flow were retained.

## Validation

- Lint, TypeScript and production build passed.
- All 56 repository tests passed, including project event privacy checks.
- Browser checks covered 21 routes, four existing solution redirects, single h1/metadata/canonicals, and unknown project 404 behavior.
- Representative homepage, audit, project, solutions and pricing pages had no horizontal overflow at 320, 375, 768, 1024 and 1440px in English/Arabic and light/dark themes.
- Mobile navigation, enquiry validation, step back and answer preservation, hero CTA events and project events passed with zero browser errors. External tracking and lead submission requests were blocked during tests. No test leads were sent.
- The protected Next.js instructions block is unchanged.
- Funnel version is 2026-10-platform-audit. No conversion uplift or Core Web Vitals improvement is claimed without production measurement.
