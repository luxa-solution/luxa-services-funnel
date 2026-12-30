# Luxa funnel improvements

This branch is based on upstream main at 8a9bbb2. It preserves existing enquiry submission, server actions, Supabase persistence, campaign attribution, booking embeds, Arabic/RTL and theme controls.

The homepage now uses a product-led hero, an editorial workflow story, a large capability screen, asymmetric industry examples, curated category proof, a contrasting audit narrative, investment guidance, and a closing audit action. The composition audit and current visual foundations are documented in visual-direction-revision.md. The hero and closing section have one primary action: Book a Platform Audit. The enquiry form remains at /audit; the hero does not duplicate it.

## Evidence

Client reviews live in data/reviews.ts and are quoted word for word; Arabic versions are labelled as translations. Featured presents four existing capability examples: Luxa Growth & Sales Workspace, Refil, Rawdah School Management System, and Lynkz Link Analytics Portal. Bryt Kids is also featured. Five focused categories also include Rawdah Kids, Teverse, Al Muwahhid Concept, and Restock Platform Admin Console. Category identifiers are typed and independent from project status. Markazul Bayaan is hidden from all public listings, its detail route, and the sitemap until screenshots are available; its draft content is retained. Existing substantive case-study routes remain accessible and are included in the sitemap.

Thirteen screenshot copies are resized to at most 1600px and encoded as WebP (about 675 KiB combined). Originals under public/images/temp remain local. Refil is ongoing and its app previews are labelled as launch-page previews. Teverse is a cloud consultancy website. Al Muwahhid does not claim future CMS functionality. Markazul Bayaan remains unpublished while its screenshots are unavailable.

Project copy and interface labels support English and Arabic. Mobile previews use a consistent 4:3 crop with a link to the full-size image; desktop uses a wide product composition. Category panels remain mounted with crawlable copy and links; inactive panels are hidden. Below-the-fold media is lazy loaded.

## SEO and publishing

The site URL is https://www.luxasolution.com, set once as websiteUrl in data/business.ts. NEXT_PUBLIC_SITE_URL is no longer read. The old production host redirects there permanently through next.config.ts. The business URL, canonical URLs, social metadata, structured data, robots and sitemap follow websiteUrl. Contact and booking details continue to come from data/business.ts.

Pages share titles, descriptions, Open Graph/Twitter cards and canonicals. Organization, WebSite, Service and project breadcrumb schemas describe only existing content. Solution redirects to the consolidated /solutions page remain intact.

## Measurement

The existing Umami provider and event names remain in use:

- hero_cta_clicked: primary audit action and secondary hero work link.
- book_call_clicked: audit and scheduling navigation.
- case_study_clicked: project context, screenshot or live-site link. Optional project_slug and interaction (context, screenshot, live_site) describe selected work.
- solution_cta_clicked: consolidated solution links as well as detail links.
- work_category_selected: a known category identifier only; keyboard and pointer selection use the same event.
- industry_navigation: contextual industry link, with industry_slug.
- lead_form_started, lead_form_step_completed, lead_form_step_back, lead_form_validation_failed, lead_form_submitted, lead_form_abandoned: the existing enquiry journey.
- booking_opened and booking_completed: the existing scheduler flow.

No form values or arbitrary destination URLs are added to analytics. Property allowlists and privacy filtering remain in force. The tests cover removal of private and URL-shaped values from project events.

## Scope

Visitors see the dark theme until they choose another. Only a real choice is saved, in the luxa-theme-choice cookie. The revised visual direction uses Geist, recurring Breathine emphasis, navy type, azure actions, intentional moderate radii, and pale blue/cyan atmosphere behind actual product screens. One navy audit section supplies contrast. Motion lives in components/motion and app/globals.css: sections marked data-reveal rise once as they scroll in, the hero screens drift and lean slightly, and the mouse wheel glides (Lenis). It is all off for reduced-motion visitors, and nothing is hidden without JavaScript. Existing pricing, legal/contact navigation and the real enquiry/booking flow were retained.

## Validation

- Lint, TypeScript and production build passed.
- All 57 repository tests passed, including project event privacy checks.
- Browser checks covered 21 routes, four existing solution redirects, single h1/metadata/canonicals, and unknown project 404 behavior.
- Representative homepage, audit, project, solutions and pricing pages had no horizontal overflow at 320, 375, 768, 1024 and 1440px in English/Arabic and light/dark themes.
- Mobile navigation, enquiry validation, step back and answer preservation, hero CTA events and project events passed with zero browser errors. External tracking and lead submission requests were blocked during tests. No test leads were sent.
- The protected Next.js instructions block is unchanged.
- Funnel version is 2026-10-product-led-audit. No conversion uplift or Core Web Vitals improvement is claimed without production measurement.

Follow-up verification: Markazul Bayaan is absent from the English/Arabic homepage and case-study HTML, the Education category now shows two projects, the sitemap excludes the draft, and its detail route returns 404. Lint, typecheck, and the production build passed after this change.

## Glass and theme refinement

Navigation now spans the full viewport below 640px, with no inset or rounded mobile container. The floating desktop navigation uses a translucent, blurred material over a shared blue/cyan page atmosphere; its outer shell and the hero stay transparent to avoid a hard background seam. Selected content panels, pricing cards, enquiry surfaces, and product presentation stages share theme-aware glass colors, subtle edge highlights, and soft shadows. Section tints fade to transparent, and the navy audit narrative has broad gradient transitions.

Product screenshot chrome, borders, and frame backgrounds follow light/dark theme colors. The screenshots themselves remain faithful to the client interfaces. Reduced-transparency preferences and browsers without backdrop-filter get readable solid surfaces. Geist remains primary. Breathine Regular recurs through English hero/section accents, shared page headings, pricing, audit, and booking. The owner requested integration of the supplied download and will arrange its commercial/webfont license separately; asset provenance is recorded in app/fonts/README.md.

Production build, lint, and typecheck passed. Targeted browser checks covered homepage, audit, pricing, solutions, and project detail at 320/375/768/1024/1440px in both locales and themes. Mobile navbar bounds match the viewport, frame styles differ by theme, mobile navigation and form errors work, reduced transparency disables blur, and no horizontal overflow or browser errors were detected.

Typography follow-up: the self-hosted 23.4 KiB Breathine WOFF2 loaded in 108 page checks across nine representative routes, 320/375/1440px, both themes, and both locales. English headings use regular script without synthetic italic/bold; Arabic keeps its sans-serif. Final visual review adjusted script spacing and dark navbar opacity for readable strokes and overlays.
