<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

## Brand Architecture

The public-facing brand is Luxa.

Do not create separate product brands like Luxa Edu, Luxa Health, Luxa Ops, or Luxa SaaS unless explicitly requested.

Use one Luxa brand with vertical-specific pages:

- Luxa for Education
- Luxa for Healthcare Training
- Luxa for Business Operations
- Luxa for SaaS Founders

The main conversion action across all pages is booking a Platform Audit.

## Project context

Luxa is the public brand for a marketing funnel that sells custom platform work across education, healthcare training, business operations, and SaaS founder use cases. The primary conversion action is booking a Platform Audit.

## Tech stack

- Next.js App Router with TypeScript.
- Tailwind CSS v4 and shadcn/ui components.
- Root-level `app/` structure is the current convention for this repo; do not introduce `src/app` unless the whole app is intentionally migrated.

## Design direction

- Dark enterprise SaaS: precise, modern, high-trust, and operational.
- Use restrained surfaces, strong typography, and purposeful contrast.
- Avoid fake metrics, over-branded vertical names, and decorative UI that implies finished product depth before it exists.

## Core routes

- `/`
- `/solutions/custom-lms`
- `/solutions/business-dashboards`
- `/solutions/internal-tools`
- `/solutions/saas-portals`
- `/industries/education`
- `/industries/healthcare-training`
- `/industries/business-operations`
- `/industries/saas-founders`
- `/case-studies`
- `/case-studies/[slug]`
- `/pricing`
- `/audit`
- `/book-call`
- `/about`

## Component rules

- Keep reusable marketing UI in `components/marketing`.
- Keep audit-specific UI in `components/audit`.
- Keep analytics provider wrappers in `components/analytics`.
- Prefer shadcn/ui primitives for forms, cards, buttons, disclosure, tabs, and sheets.

## Content rules

- Public brand name is Luxa only.
- Vertical copy should use phrases like "Luxa for Education" rather than creating new public brands.
- Primary CTA: Book a Platform Audit.
- Secondary CTA: View Case Studies.
- Pricing is guidance only, not fixed packages.

## Accessibility rules

- Use semantic headings and landmarks.
- Maintain keyboard-accessible controls and visible focus states.
- Do not rely on color alone to communicate meaning.
- Keep placeholder copy concrete and free of lorem ipsum.

## Implementation rules

- Read the relevant local Next.js docs before changing App Router files.
- Do not add Supabase, email, analytics, or CRM integrations until the backend phase.
- Prefer typed data exports from `data/` for marketing content.
- Keep foundation pages minimal until the full funnel UI phase begins.

## Testing checklist

- Run lint after changes.
- Run build or typecheck when available.
- Check that every core route has metadata, a semantic heading, and Luxa-aligned placeholder copy.
- Confirm the protected Next.js instructions block in this file remains intact.

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Delivery workflow

For every implementation task:

1. Work on the `staging` branch. Create it from `main` only when it does not yet exist.
2. Preserve unrelated user changes and keep the task scoped to `staging`.
3. Run the repository quality gates before completion.
4. Commit the completed work with a conventional commit message.
5. Push `staging` and open a pull request from `staging` to `main`.
6. Include the pull-request URL in the final handoff.

Do not commit implementation work directly to `main`.

## Shape consistency

- Luxa uses square corners for app surfaces and controls: cards, panels, images, buttons, fields, menus, badges, and chips. Use `rounded-none`; keep the shared radius token at zero. Do not introduce pill shapes or arbitrary corner radii.
- Circular radio indicators are a semantic control exception, not a surface style.

## UI workflow

For layout, typography, spacing, or visual consistency work, read and apply [visual-hierarchy](.agents/skills/visual-hierarchy/SKILL.md). Keep hierarchy rules in that skill and shared style roles in `app/globals.css`.
