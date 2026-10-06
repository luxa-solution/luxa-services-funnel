> Historical design record. The layout and hero decisions below are superseded by [the homepage overhaul](homepage-overhaul.md): a four-field hero enquiry, normal booking navigation, and a two-step dedicated audit.

# Concise funnel decisions

## Conversion goal

The primary goal is to move a qualified visitor toward one action: booking a
Platform Audit. Case studies, pricing guidance, and solution summaries support
that decision; they are not separate conversion goals.

## Primary path

1. Understand the promise.
2. Inspect two relevant builds.
3. Self-qualify on problem type and starting investment.
4. Book a Platform Audit.

## What changed

- Reduced the homepage from seven content sections to four focused blocks.
- Kept the quick-start audit form as the hero's primary conversion surface and
  removed the repeated email/Calendly actions around it.
- Reduced the top navigation to Solutions, Work, Pricing, and the audit CTA.
- Consolidated four solution routes into `/solutions`, with each solution
  summarized on one page.
- Removed industry pages from the funnel navigation.
- Reduced the footer to one short positioning statement and four supporting
  links.
- Rebuilt the final CTA around the concrete outputs of the Platform Audit.

## What remains available

No detailed marketing copy was deleted. The existing solution, industry,
process, pricing, and localized copy remains in `data/` for future campaigns or
dedicated landing pages. Existing industry page files also remain in the app.

## Research basis

- Nielsen Norman Group recommends short, scannable web copy with meaningful
  headings: https://www.nngroup.com/articles/be-succinct-writing-for-the-web/
- HubSpot's navigation tests found that removing non-conversion links improved
  conversion on its tested landing pages, with the largest lifts on
  middle-of-funnel offers:
  https://blog.hubspot.com/marketing/landing-page-navigation-ht
- Unbounce's 2024 benchmark is based on 41,000 landing pages and 57 million
  conversions, and emphasizes a focused CTA and plain-language copy:
  https://unbounce.com/landing-pages/whats-a-good-conversion-rate/

## What to monitor

- Homepage to audit-start rate
- Audit start to completion rate
- Case-study click-through before audit starts
- Calendly usage versus the structured Platform Audit
- Qualified lead rate, not only raw form volume
