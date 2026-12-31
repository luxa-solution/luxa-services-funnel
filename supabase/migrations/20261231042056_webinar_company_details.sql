-- Keep the original RPC available for deployed clients.
alter table public.webinar_registrations
  add column company_name text check (char_length(company_name) between 1 and 120),
  add column company_role text check (company_role in
    ('owner','manager','team_member','self_employed','student','other'));

create function public.register_webinar_with_company(
  p_source text, p_name text, p_email text, p_locale text,
  p_consent_text text, p_source_hash text, p_company_name text, p_company_role text
) returns text
language plpgsql security invoker set search_path = ''
as $$
declare
  result text;
begin
  result := public.register_webinar(p_source, p_name, p_email, p_locale, p_consent_text, p_source_hash);
  if result = 'saved' then
    -- A repeat submission may supply missing fields but cannot replace existing values.
    update public.webinar_registrations
    set company_name = coalesce(company_name, nullif(btrim(p_company_name), '')),
        company_role = coalesce(company_role, nullif(btrim(p_company_role), ''))
    where source = p_source and email = lower(btrim(p_email))
      and ((company_name is null and p_company_name is not null)
        or (company_role is null and p_company_role is not null));
  end if;
  return result;
end;
$$;

revoke all on function public.register_webinar_with_company(text,text,text,text,text,text,text,text)
  from public, anon, authenticated;
grant execute on function public.register_webinar_with_company(text,text,text,text,text,text,text,text)
  to service_role;
