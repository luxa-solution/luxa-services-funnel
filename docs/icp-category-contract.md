# ICP category contract

The homepage enquiry and dedicated public Platform Audit submit `icp_category` as a stable machine value. All canonical definitions live in `data/icp-categories.ts` and match the dashboard CRM taxonomy exactly.

- The homepage, audit form, and audit audience summary use the same typed definitions.
- Public selectors show the ten target industries and `other` as “Other industry.”
- `other` routes the lead to manual review.
- `not_icp` exists in the canonical model but is excluded from public options, drafts, and submissions.
- The legacy `industry` database field receives the same stable value for compatibility; `icp_category` is authoritative for ICP reporting.
- Umami form events emit the stable value as both `icp_category` and the compatibility property `industry`.
- The current homepage submits in place; it does not redirect visitors to finish a draft on the audit page.

Server-side validation rejects unknown or internal-only values before any Supabase write.

| Stable value | Public label | Public? |
| --- | --- | --- |
| `hospital` | Hospitals | Yes |
| `school` | Schools | Yes |
| `logistics` | Logistics companies | Yes |
| `digital_marketing_agency` | Digital marketing agencies | Yes |
| `clinic` | Clinics | Yes |
| `online_learning_platform` | Online learning platforms | Yes |
| `supply_chain` | Supply chain businesses | Yes |
| `factory_manufacturing` | Factories & manufacturing | Yes |
| `real_estate_property_management` | Real estate & property management | Yes |
| `oil_gas` | Oil & gas firms | Yes |
| `other` | Other industry | Yes, manual review |
| `not_icp` | Not ICP / disqualified | No, CRM only |

The September 2026 hero enquiry requires name, email, organisation type, and platform need. Legacy three-field submissions remain accepted with NULL classification; do not treat that absence as disqualification.
