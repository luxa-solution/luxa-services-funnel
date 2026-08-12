# ICP category contract

The public Platform Audit submits `icp_category` as a stable machine value. Public choices are defined in `lib/leads/icp-categories.ts` and match the dashboard CRM taxonomy.

- The public form shows the ten target industries and `other` as “Other industry.”
- `other` routes the lead to manual review.
- `not_icp` is an internal CRM outcome and is never accepted from the public form.
- The legacy `industry` database field receives the same stable value for compatibility; `icp_category` is authoritative for ICP reporting.

Server-side validation rejects unknown or internal-only values before any Supabase write.
