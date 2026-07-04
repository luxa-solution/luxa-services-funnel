# Luxa Design System

## Direction

Luxa is a dark enterprise platform partner: precise, calm, technical, and commercial. The interface communicates trust, process, and serious engineering before spectacle. Visual richness is layered and controlled — never noisy.

## Color system

Base:

- Background: `#070A12`
- Surface (card): `#0D1220`
- Surface elevated: `#111827`
- Border: `#1F2937`
- Text primary: `#F8FAFC`
- Text secondary: `#CBD5E1`
- Text muted: `#64748B`–`#94A3B8`

Accent families:

- **Primary — cyan** (`#38BDF8`, dark `#0284C7`): CTAs, links, focus rings, primary emphasis. This is the dominant accent.
- **Secondary — indigo/violet** (`#818CF8` / `#6366F1`, token `--accent-violet`): depth in gradients, badges, secondary highlights. Used tastefully, never equal to cyan.
- **Tertiary — teal/emerald** (`#2DD4BF`, token `--accent-teal`): status, confidence, workflow completion, deliverable markers, positive indicators.

System colors:

- Success: `#22C55E`
- Warning: `#F59E0B`
- Danger: `#EF4444`

Rules: no rainbow UI. Cyan leads, violet adds premium depth, teal supports success/status. Accents are assigned by section, state, or hierarchy — not decoration.

## Material system

Surfaces have intentional hierarchy (defined as utilities in `app/globals.css`):

1. **Base surface** — standard page sections on the deep navy background.
2. **Elevated surface** (`.surface-elevated`) — standard cards: soft top edge highlight over `--card`.
3. **Soft premium surface** (`.surface-premium`) — large content panels, workflow previews, forms: gradient depth plus inner glow.
4. **Glass surface** (`.surface-glass`) — selected featured elements: translucent blur with a solid fallback via `@supports`.
5. **Liquid glass** (`.surface-liquid-glass`) — high-impact moments only: hero floating panels, highlighted pricing, final CTA.

Component wrappers live in `components/marketing/surfaces.tsx` (`PremiumSurface`, `GlassCard`, `FloatingGlassPanel`). Most content stays on solid/elevated surfaces for readability; glass is for emphasis.

## Background system

- Faint grid lines (`.bg-grid-lines`) and dot matrix (`.bg-dot-matrix`) patterns, always masked (`.mask-fade-radial`, `.mask-fade-b`, `.mask-fade-y`).
- Radial glow atmospheres per section: cyan (`.bg-section-glow`), violet (`.bg-section-glow-violet`), teal (`.bg-section-glow-teal`), and the layered hero glow (`.bg-hero-glow`).
- Hairline gradient dividers (`via-primary/30`) mark hero, navbar, and footer boundaries.
- Patterns are slightly visible, never loud; opacity is the primary control.

## Motion

Restrained and precise — motion supports hierarchy, never entertains:

- Hover lift on cards (`.card-lift`), border glow on hover, arrow nudges.
- One-time staggered rise reveal in heroes (`.animate-rise` + delay utilities).
- Animated conic gradient border reserved for the single highest-emphasis panel (`.gradient-border-panel`).
- All motion respects `prefers-reduced-motion` (global override in `globals.css`).
- CSS transitions/keyframes only; no animation libraries.

## Typography

- Geist Sans for UI and headings; Geist Mono for numeric/system chips.
- Hierarchy through size, weight, and tracking — not decorative effects.
- Hero: 4xl–6xl semibold, tight tracking, balanced wrapping.
- Body copy concise, concrete, and hype-free. Every line earns its place.

## Imagery

- No stock photos of people.
- Prefer CSS/SVG product visuals: dashboard mockups, LMS previews, workflow diagrams, role-access indicators.
- Illustrative labels must be clearly generic (e.g. "Active workflows", "Pending approvals") — never fake metrics.
- Future generated assets should be abstract/branded product visuals, specified per section before generation.

## Layout rules

- Max-width containers (max-w-6xl) with full-width atmospheric sections.
- Alternate dense and spacious sections; tinted/glow variants create rhythm.
- Mobile is designed, not merely stacked: readable headings, comfortable touch targets, no horizontal overflow.

## Component list

- Marketing navbar (glass, scroll-aware sticky)
- Site footer (patterned premium surface)
- Section wrapper (default / tinted / glow / glow-violet / glow-teal)
- Hero section (layered product visual + floating glass panels)
- Surfaces: PremiumSurface, GlassCard, FloatingGlassPanel
- Feature card, solution card, industry card, case study card
- Process timeline, workflow preview, trust strip
- Pricing range card (liquid-glass highlight variant)
- Dashboard mockup frame, LMS preview frame
- Booking CTA (animated gradient border panel)
- Audit form (premium surface, radio card fields)

## Accessibility expectations

- Semantic headings and landmarks on every route.
- Visible focus states from shadcn/ui primitives.
- Labeled form fields with useful error copy.
- Color contrast meets WCAG AA; color is never the only signal.
- All motion honors reduced-motion preferences.
