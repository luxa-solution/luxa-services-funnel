-- Run in a disposable database with the webinar migration. No changes persist.
begin;
set local role service_role;
do $test$
declare
  event text := 'test-' || gen_random_uuid();
  fingerprint text := replace(gen_random_uuid()::text, '-', '') || repeat('a',32);
  initial_consent_at timestamptz;
  saved public.webinar_registrations%rowtype;
begin
  if public.register_webinar(event,'Example',' Example@Example.org ','en',null,fingerprint) <> 'saved'
    then raise exception 'First signup failed'; end if;
  select * into strict saved from public.webinar_registrations where source=event;
  if saved.marketing_consent or saved.email <> 'example@example.org'
    then raise exception 'Invalid initial consent or address'; end if;

  perform public.register_webinar_with_company(event,'Example','example@example.org','ar','Arabic consent',fingerprint,' Studio ',null);
  select marketing_consent_at into strict initial_consent_at from public.webinar_registrations where source=event;
  perform public.register_webinar(event,'Example','example@example.org','en',null,fingerprint);
  perform public.register_webinar_with_company(event,'Example','example@example.org','en','Other consent',fingerprint,'Changed','owner');
  select * into strict saved from public.webinar_registrations where source=event;
  if saved.company_name is distinct from 'Studio' or saved.company_role is distinct from 'owner'
    then raise exception 'Company details not preserved'; end if;
  if not saved.marketing_consent or saved.marketing_consent_text is distinct from 'Arabic consent'
    or initial_consent_at is null or saved.marketing_consent_at is distinct from initial_consent_at
    then raise exception 'Lost consent'; end if;

  for i in 5..30 loop
    if public.register_webinar(event,'Example','example@example.org','en',null,fingerprint)<>'saved'
      then raise exception 'Throttled too early'; end if;
  end loop;
  if public.register_webinar(event,'Other','other@example.org','en',null,fingerprint)<>'rate_limited'
    then raise exception 'No rate limit'; end if;
  if (select count(*) from public.webinar_registrations where source=event) <> 1
    then raise exception 'Duplicate or blocked signup persisted'; end if;
  if public.register_webinar(event,'Other','other@example.org','ar',null,repeat('b',64))<>'saved'
    then raise exception 'Blocked a different IP'; end if;
end;
$test$;
rollback;
