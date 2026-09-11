-- Apply before deploying the shortened enquiry forms. Existing rows are unchanged.
-- Missing company information is represented as NULL, not invented qualification.
alter table public.lead_submissions alter column company drop not null;
