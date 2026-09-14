# Luxa homepage and audit design decisions

## Hero refinement — 14 September 2026

Adapted the supplied visual reference to Luxa's dark and teal theme, while preserving the approved mission headline. The existing Instrument Serif font now accents “easier to run”; interface text retains Plus Jakarta Sans and Arabic retains its locale typography. Light mode remains supported.

The hero pairs a prominent **Book a Platform Audit** link to `/book-call` with **View Case Studies**. The framed four-field enquiry remains a separate action with its existing validation, submission, and booking semantics. Three short benefits replace the longer audit-process cards. A compact strip links to the existing Luxa sales workspace and Rawdah case studies using their actual screenshots and localized metadata.

The composition uses CSS and existing optimized images, with no added animation library, external assets, integrations, invented metrics, logos, or testimonials. Mobile benefits stay in a compact row to keep the form close to the proposition. Booking and case-study links remain keyboard accessible; screenshot hover effects respect reduced motion.

Validation: lint, typecheck, production build, and 53 existing tests passed. Local Chromium checks covered English and Arabic, dark and light themes, widths from 320px to 1440px, overflow, form validation, and runtime errors. All core routes returned successfully with a Luxa title, description, and one h1. Conversion and retention uplift remains unmeasured; use the existing measurement plan below.

The following records the earlier design baseline and its rationale.

Reviewed 11 September 2026. The objective is more qualified Platform Audit bookings with less enquiry abandonment. Conversion uplift remains unmeasured; visual polish and competitor patterns are hypotheses, not evidence of Luxa's conversion rate.

## Reference review

| Reference | Observed approach | Application to Luxa |
| --- | --- | --- |
| [Funnel homepage](https://funnel.io/) and [demo page](https://funnel.io/book-demo) | Strong type, solid colour, clear CTA, product explanation and proof. Homepage booking uses normal navigation; the demo page describes the conversation. | Clear split hero, restrained teal, plain booking navigation, explicit expectations. Luxa's inline hero form is a deliberate departure. |
| [Netguru project enquiry](https://www.netguru.com/estimate-project) | Split explanation/form layout with client proof and several qualification fields, including project description. | Keep the explanation beside the form on desktop, but limit required enquiry information to the four agreed fields. |
| [Ramotion contact](https://www.ramotion.com/contact/) | Strong typographic hierarchy, generous space, visible direct email and project enquiry. | Give the form breathing room and preserve a direct booking alternative when submission fails. |
| [Clay contact](https://clay.global/contact) | Concise contact invitation with direct email. | Keep the invitation human and avoid demanding a finished technical specification. |

These public pages reveal interaction patterns, not their conversion performance. Luxa uses its own project screenshots and no photographs or illustrations of people. No borrowed client logos, testimonials, metrics, or booking durations are introduced.

## Answers to the design questions

- **Is this the best hero?** It is a testable starting point: an immediate custom-software proposition, concrete platform examples, four visible fields, and a case-study link. Desktop pairs explanation and form; mobile puts a short explanation first and the form directly after it. Cold visitors can inspect work before enquiring.
- **Is the copy useful?** “Make your organisation easier to run.” leads with the company mission. The eyebrow and supporting text identify custom business software, learning platforms, dashboards, portals and internal systems. The process and FAQ explain that improving a process or connecting existing tools may be enough. “Start a conversation” welcomes general enquiries; sending does not silently book a call. See the [copy voice guide](copy-voice.md) for the approved mission and belief.
- **Is the font appropriate?** Retain Plus Jakarta Sans for a consistent, readable interface and headline. A new font family alone does not establish premium positioning or conversion performance. Arabic retains the site's locale typography.
- **Is the composition premium?** Use a calm dark surface, strong scale, restrained borders, aligned form controls and real interface imagery. Remove homepage scroll reveals that can hide content. Quality comes from spacing, readability and usable states as well as visual treatment.
- **Should sections move?** Yes: proposition/enquiry → selected work → solution outcomes → audit process → target organisations → investment and FAQs → closing enquiry/booking actions. Show evidence before longer explanations. Keep one enquiry form.

[Nielsen Norman Group's homepage guidance](https://www.nngroup.com/articles/homepage-design-principles/) supports helping visitors understand an organisation and reach their tasks. [Baymard's form-label guidance](https://baymard.com/blog/required-optional-form-fields) supports explicit required/optional labels; its ecommerce findings should not be treated as a numerical forecast for this B2B funnel. [web.dev's business performance cases](https://web.dev/case-studies/vitals-business-impact) support treating speed as part of the experience, without transferring another company's uplift to Luxa.

## Interaction contract

- Hero requires name, email, canonical organisation segment, and platform need. “Help me decide” prevents visitors needing a technical answer to proceed.
- The ten target segments and Other industry are public. Not ICP/disqualified stays internal. The server validates stable values.
- Dedicated audit has two steps, retained answers when going back, optional challenge/company information, and no mandatory budget or timeline.
- shadcn Select supports keyboard navigation, wrapping long labels and RTL. Errors identify fields and focus the first invalid control. Pending, failure and success states remain in the page.
- Booking uses `/book-call`, without a modal. Contact prefill uses short-lived session storage; blocked storage does not prevent booking. The external scheduler loads on the booking page.
- Booking loading uses a decorative calendar skeleton with a screen-reader status; the iframe stays inaccessible until a trusted ready event. A delayed or failed load shows a compact recovery panel with retry and a direct link instead of an empty iframe.

## Measurement and next experiment

Use existing analytics with funnel version `2026-09-hero`; no new integration is added. Compare enquiry starts against persisted submissions, booking-page opens against confirmed bookings, and qualified/attended calls against relevant visits. Segment by device, acquisition source and ICP where available. Keep contact details out of analytics.

Record a baseline and observation window before judging the redesign. Treat browser abandonment events as directional because browsers can drop unload telemetry. Do not equate more time on page with success: a fast qualified booking is a good outcome. Monitor mobile completion, validation failures and scheduler failures alongside lead quality.

The next useful controlled experiment is four-field hero enquiry versus direct booking for comparable traffic, holding the offer and source constant. Predefine the primary metric, sample size based on baseline traffic, minimum meaningful effect and stopping rule. Review qualified bookings and attendance rather than optimising only raw form volume. Avoid declaring a winner from a handful of leads.

## Release verification

For a fresh database, apply the existing nullable-company migration and check the private dashboard's handling of absent qualification. The connected database constraint is resolved as recorded below. Confirm the actual Platform Audit Calendly event URL and availability: the configured account URL is not proof that visitors can select an audit slot. Local simulated calendar tests do not replace that check.

Resolved September 12, 2026: the owner applied the nullable-company migration and confirmed successful hero submissions. A subsequent read-only check of the connected Supabase schema confirmed that `company` is optional. The earlier constraint warning is no longer a release blocker.
