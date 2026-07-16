# Luxa Design System

## Direction

Luxa is a dark enterprise platform partner: precise, calm, technical, and commercial. The interface should now feel more like a premium product studio: richer color, better proof, direct conversion, and controlled motion without losing operational seriousness.

## Color System

Base tokens use cool OKLCH-tinted neutrals in `app/globals.css`:

- Background: deep luxury navy
- Card: elevated dark blue surface
- Surface elevated: slightly lighter operational surface
- Text primary: warm off-white
- Text secondary: cool blue-gray
- Border: tinted navy-gray

Accent roles:

- Cyan or blue: precision, primary CTAs, focus states, links, and system clarity.
- Violet: premium creative depth, selected work atmosphere, hero depth, and high-value highlights.
- Teal or emerald: trust, progress, completion, process markers, and positive states.
- Warm accent: restrained CTA energy, investment cues, and pricing emphasis only.

Rules:

- Use the multi-accent palette by section and meaning, not randomly.
- Cyan leads primary conversion. Violet adds depth. Teal supports progress and confidence. Warm accent is rare.
- No rainbow UI, no single-color monotony, and no fake metric color coding.

## Material System

Surfaces have intentional hierarchy:

1. Base surface: open page background.
2. Elevated surface (`.surface-elevated`): standard information cards.
3. Premium surface (`.surface-premium`): larger panels, pricing support, form wrappers, and workflow previews.
4. Glass surface (`.surface-glass`): image-led proof and selected featured moments.
5. Liquid glass (`.surface-liquid-glass`): hero form, highlighted pricing, and final CTA only.

Card variants must stay distinct:

- Hero conversion card: form-first, atmospheric screenshot layer, direct schedule and email actions.
- Pricing card: figure-first, short range note, "Best for" line, essential inclusions, consultative footer.
- Work card: screenshot-led, problem, what Luxa built, qualitative outcome, and a similar-system CTA.
- Solution card: offer-led with icons and module chips.
- Industry card: compact vertical use case with assigned accent.
- Process card: sequential, deliverable-focused, calm.
- CTA card: radiant, concise, and action-heavy.

## Typography

- Primary font: Plus Jakarta Sans via `next/font`, used for UI, body, and headings.
- Numeric/system font: Geist Mono for structural numbers, ranges, and compact chips.
- Display accent: Instrument Serif italic via `.serif-accent`.
- Cursive or serif accents appear sparingly in high-impact areas only: hero accent, selected work label, final CTA, and occasional process or pricing details.
- Do not use the accent font in nav, forms, dense UI, pricing details, or body copy.
- Project rule: no negative letter spacing. Large headings should rely on size, line-height, weight, and composition.

## Motion

Motion is professional and restrained:

- Hero elements use staggered rise reveals.
- Cards use subtle lift, border glow, image reveal, and arrow movement.
- Audit form steps use short guided transitions.
- Pricing figures and structural proof numbers use count-up animation through `CountUpNumber`.
- Section reveals use one calm entrance, without scroll-event handlers.
- All motion respects `prefers-reduced-motion`.

Count-up rules:

- Use only real or structural numbers: 4 core systems, 5 audit steps, 4 selected builds, pricing ranges.
- Do not animate fake client counts, fake revenue, or fake performance claims.
- Keep numbers useful, calm, and sparse.

## Imagery

- Use real product screenshots from `public/images/luxa-showcase*.png`.
- Use screenshots as proof, not as a raw gallery.
- Preferred treatments: framed image cards, dark veils, blurred atmosphere behind the hero form, gradient masks, and screenshot-led work cards.
- Do not use people stock images.
- Do not overpower the hero form with screenshots.

## Logo And Icon

- Use `/public/images/luxa-logo.png` in the navbar and footer with fixed display boxes and `object-contain`.
- Do not stretch, crop, recolor, or overwrite the logo.
- Metadata points to the existing `/icon.svg` App Router icon.
- Do not overwrite icon or logo assets.

## Copy Rule

- Public-facing copy must not include em dash characters.
- Replace em dashes with commas, colons, semicolons, periods, parentheses, line breaks, or simple hyphens where natural.
- Do not alter slugs, file names, class names, package names, or code syntax for this rule.

## Accessibility Expectations

- Semantic headings and landmarks on every route.
- Labeled form fields with useful error copy.
- Visible focus states from shadcn/ui primitives.
- Contrast should meet WCAG AA.
- Color is never the only signal.
- Motion honors reduced-motion preferences.
