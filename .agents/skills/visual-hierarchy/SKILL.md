---
name: visual-hierarchy
description: Design and review Luxa interfaces for clear visual hierarchy, Gestalt grouping, typography, and spacing. Use for page layouts, forms, cards, navigation, and visual consistency work; not for backend-only changes.
---

# Visual hierarchy

Apply this skill when changing Luxa UI. Preserve the requested content, workflows, locale support, shared patterns, and square-corner theme. Improve the existing composition before adding elements.

## Decide what leads

Identify the visitor's task and the primary action of each region. On marketing pages this is usually booking a Platform Audit. Use one dominant headline and one solid primary action per decision group. Secondary actions use quieter text links. A form submit button remains prominent within its own panel; do not hide essential controls to force a single focal point across the whole page.

Use context → headline → supporting text → action as a starting arrangement, not a mandatory template for every card or screen. An eyebrow is optional, short, and lower emphasis than the headline. Omit it when it only repeats the heading. Do not manufacture metrics, testimonials, or visuals to fill space.

## Type and spacing

Use the `vh-*` hierarchy classes in `app/globals.css` for shared roles:
- `vh-page-title`: primary page heading, responsive 36–60px, 1.12 line height.
- `vh-section-title`: section heading, responsive 28–40px, 1.2 line height.
- `vh-card-title`: card heading, 20px, 1.4 line height.
- `vh-eyebrow`: quiet 12px context label.
- `vh-supporting`: 16–18px supporting copy with comfortable line height and a bounded reading measure.
- `vh-icon-block`: a quiet 40px square icon container.

Use 8px-based layout steps: 8 within a tight label group, 16 between title and description, 24 or 32 for card padding and actions, 32 or 48 between groups, and 64 or 96 between page sections. A 4px half-step is appropriate for compact controls and optical alignment. These are defaults, not reasons to distort a dense table or an accessible form.

Headings communicate document structure independently of visual size. Keep one h1 per page; preserve form labels, help text, validation associations, keyboard focus, and readable Arabic line heights. Avoid all-caps paragraphs, tiny essential text, and competing display fonts.

## Grouping and alignment

- Proximity: icon and related text belong in the same flex/grid item. Keep their gap smaller than the gap to the next item.
- Similarity: equivalent cards, labels, and actions share type, spacing, and treatment.
- Alignment: use one text edge within a content group. Prefer logical start/end alignment for RTL. Top-align icons with multiline text; center-align short single-line controls.
- Common region: a restrained panel or background can group content. Do not combine nested frames, glows, dividers, and badges for the same purpose.
- Use block icon/text groups for explanations and benefits; use inline icons for short actions and labels. Let mobile groups stack without detaching icons from their text.

Use whitespace before adding horizontal rules. Keep shared `EditorialBackdrop` and `BookingCTA` treatments: background geometry should remain behind content, and removing clutter must not erase Luxa's visual identity. Keep all app surfaces square; circular radio indicators are the semantic exception.

## Apply and verify

Inspect callers before changing a shared component. Prefer shared hierarchy roles and components over page-specific copies; preserve intentional layouts for the enquiry and booking pages. Do not change backend contracts, routes, or copy claims to solve a presentation issue.

Inspect representative desktop and 320–390px mobile renders, plus Arabic/RTL and light/dark themes. Check heading order, primary/secondary contrast, text measure, grouping, card padding, wrapping, focus, dropdowns, and error states. Compare adjacent sections to catch repetition and competing emphasis. Run repository quality gates and follow its staging/PR workflow. Report what changed and distinguish visual improvements from unmeasured conversion uplift.

The principles named by the user—Gestalt grouping, typographic hierarchy, an 8pt spacing system, and contrast/repetition/alignment/proximity—guide judgment; this skill does not claim to reproduce Refactoring UI, Material Design, or Apple HIG specifications.
