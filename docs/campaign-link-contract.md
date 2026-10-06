# Campaign link contract

Luxa campaign links are created in the private dashboard and resolved by this public
funnel. The dashboard repository owns the shared Supabase migration; this repository
must not duplicate it.

## Public route

`GET /go/{public_code}` resolves `public.resolve_marketing_link_and_increment`, adds
one UTC aggregate redirect request, and returns an uncached `302` to `/audit` with:

- `utm_source`, `utm_medium`, `utm_campaign`, optional `utm_content`, and optional
  `utm_term`;
- `utm_id`, containing the immutable campaign tracking ID;
- `luxa_link`, containing the immutable link public code.

Malformed and unknown codes return `404`. If Supabase is unavailable, the route fails
open to untagged `/audit` so a database incident cannot block a prospect. Request
parameters cannot control the destination. Known paid-ad click identifiers are passed
through but are not persisted by Luxa.

## Attribution

The browser stores complete first- and last-touch source, medium, campaign, content,
term, campaign ID, and link ID fields. Direct visits do not erase a meaningful touch.
Lead validation allowlists only those fields before writing the attribution JSON to
`lead_submissions`.

`campaign_link_arrived` is emitted only when the current audit URL contains valid
campaign and link identifiers. It is deduplicated per link within the tab session.
Umami receives no lead identity or form answers.

## Data boundary

Redirect statistics are daily aggregate counts. Luxa does not store an IP address,
user agent, cookie ID, raw referrer, or individual redirect event for this feature.
Redirect requests may include bots and preview scanners and must never be presented as
unique people.
