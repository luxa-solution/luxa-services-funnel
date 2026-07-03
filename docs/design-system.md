> Current direction: dark enterprise base, refined multi-accent system (cyan primary, indigo/violet secondary, teal/emerald tertiary), selective glass/liquid-glass surfaces, restrained premium motion, subtle patterned backgrounds, and minimal use of non-human visuals only.

# Luxa Design System

## Direction

Luxa should feel like a dark enterprise SaaS partner: precise, calm, technical, and commercial. The interface should support trust and clarity before visual spectacle. Pages should be polished but not fully designed during the foundation phase.

## Color tokens

- Background: deep neutral near-black for primary marketing surfaces.
- Surface: elevated charcoal for cards, nav, and form areas.
- Border: low-contrast neutral lines for structure.
- Text primary: warm off-white.
- Text secondary: muted blue-gray.
- Accent: restrained gold or brass for conversion emphasis.
- Success: muted green for future confirmation states.
- Warning: amber for future qualification prompts.
- Destructive: accessible red for form errors.

## Typography

- Use the configured Geist sans stack for now.
- Establish clear hierarchy with weight, size, and spacing rather than decorative effects.
- Headings should be direct and commercial.
- Body copy should stay concise, concrete, and free of hype.

## Layout rules

- Use max-width containers and full-width sections rather than nested cards.
- Keep marketing pages scannable with clear section rhythm.
- Avoid dense dashboards on placeholder pages until the UI phase.
- Mobile layouts must preserve CTAs, headings, and navigation.

## Component list

- Marketing navbar
- Site footer
- Section wrapper
- Hero section
- Solution card
- Feature grid
- Process timeline
- Case study card
- Pricing range card
- Booking CTA
- Dashboard mockup frame
- LMS preview frame
- Audit form components in a later phase
- Analytics wrappers in a later phase

## Accessibility expectations

- Semantic headings and landmarks on every route.
- Visible focus states from shadcn/ui primitives.
- Form fields must have labels and useful error copy when forms are implemented.
- Color contrast should meet WCAG AA.
- Motion, when added later, must respect reduced-motion preferences.
