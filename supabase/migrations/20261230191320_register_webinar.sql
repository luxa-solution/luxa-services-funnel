-- Webinar signups are not sales leads. Only the server may register attendees.
create table public.webinar_registrations (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (email = lower(btrim(email)) and char_length(email) between 3 and 254),
  locale text not null check (locale in ('en', 'ar')),
  registered_at timestamptz not null default now(),
  marketing_consent boolean not null default false,
  marketing_consent_text text,
  marketing_consent_at timestamptz,
  unique (source, email),
  check (
    (marketing_consent and marketing_consent_text is not null
      and btrim(marketing_consent_text) <> '' and marketing_consent_at is not null)
    or (not marketing_consent and marketing_consent_text is null and marketing_consent_at is null)
  )
);

-- Count retries as well as first registrations. Keep IP hashes separate from personal data.
create table public.webinar_registration_attempts (
  id uuid primary key default gen_random_uuid(),
  source_hash text not null check (source_hash ~ '^[0-9a-f]{64}$'),
  attempted_at timestamptz not null default now()
);
create index webinar_attempts_by_hash on public.webinar_registration_attempts (source_hash, attempted_at);
create index webinar_attempts_by_time on public.webinar_registration_attempts (attempted_at);

alter table public.webinar_registrations enable row level security;
alter table public.webinar_registration_attempts enable row level security;
revoke all on public.webinar_registrations, public.webinar_registration_attempts
  from public, anon, authenticated, service_role;
grant select, insert, update on public.webinar_registrations to service_role;
grant select, insert, delete on public.webinar_registration_attempts to service_role;

create function public.register_webinar(
  p_source text, p_name text, p_email text, p_locale text,
  p_consent_text text, p_source_hash text
) returns text
language plpgsql security invoker set search_path = ''
as $$
declare
  cutoff timestamptz := now() - interval '10 minutes';
begin
  -- Serialize simultaneous submissions from the same address across server instances.
  perform pg_advisory_xact_lock(hashtextextended(p_source_hash, 0));
  delete from public.webinar_registration_attempts where attempted_at <= cutoff;
  if (select count(*) from public.webinar_registration_attempts
      where source_hash = p_source_hash and attempted_at > cutoff) >= 30 then
    return 'rate_limited';
  end if;
  insert into public.webinar_registration_attempts (source_hash) values (p_source_hash);

  -- Keep the original registration and the first affirmative consent on retries.
  insert into public.webinar_registrations as existing
    (source, name, email, locale, marketing_consent, marketing_consent_text, marketing_consent_at)
  values (p_source, p_name, lower(btrim(p_email)), p_locale, p_consent_text is not null,
          p_consent_text, case when p_consent_text is not null then now() end)
  on conflict (source, email) do update
    set marketing_consent = true,
        marketing_consent_text = excluded.marketing_consent_text,
        marketing_consent_at = excluded.marketing_consent_at
    where excluded.marketing_consent and not existing.marketing_consent;
  return 'saved';
end;
$$;

revoke all on function public.register_webinar(text, text, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.register_webinar(text, text, text, text, text, text)
  to service_role;
