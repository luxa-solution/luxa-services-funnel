import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';
import { webinarCopy } from '../../webinar/copy';
import { MARKETING_CONSENT_TEXT, WEBINAR } from '@/lib/webinar';

vi.mock('server-only', () => ({}));

const api = vi.fn<typeof fetch>();
function submit(fields: Record<string, unknown> = {}) {
  return POST(new Request('https://example.org/api/webinar', {
    method: 'POST',
    headers: { 'x-forwarded-for': '192.0.2.10' },
    body: JSON.stringify({ name: '  Ada  ', email: ' ADA@Example.org ', ...fields }),
  }));
}

describe('webinar registration', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(WEBINAR.startsAt - 60_000);
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co/rest/v1/');
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'sb_secret_test');
    vi.stubGlobal('fetch', api.mockReset());
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it.each(['ar', 'en'] as const)('validates and persists %s with consent', async (locale) => {
    const bad = await submit({ email: 'bad', locale });
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ field: 'email', error: webinarCopy[locale].errors.email });
    expect(api).not.toHaveBeenCalled();
    api.mockResolvedValueOnce(Response.json('saved'));
    const result = await submit({ locale, marketing: true });
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ ok: true });
    const [url, options] = api.mock.calls[0];
    expect(url).toBe('https://example.supabase.co/rest/v1/rpc/register_webinar');
    expect(options?.headers).toMatchObject({ apikey: 'sb_secret_test' });
    expect(JSON.parse(String(options?.body))).toEqual({
      p_source: 'webinar-2027-01-15', p_name: 'Ada', p_email: 'ada@example.org',
      p_locale: locale, p_consent_text: MARKETING_CONSENT_TEXT[locale],
      p_source_hash: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
  });

  it('accepts retries without opt-in and sends a stable hash', async () => {
    api.mockImplementation(async () => Response.json('saved'));
    for (const marketing of [false, 'true']) expect((await submit({ marketing })).status).toBe(200);
    const [first, second] = api.mock.calls.map(([, init]) => JSON.parse(String(init?.body)));
    expect(first.p_consent_text).toBeNull();
    expect(second).toEqual(first);
  });

  it.each(['ar', 'en'] as const)('reports throttling and failed saves in %s', async (locale) => {
    api.mockResolvedValueOnce(Response.json('rate_limited'));
    const limited = await submit({ locale });
    expect(limited.status).toBe(429);
    expect(limited.headers.get('Retry-After')).toBe('600');
    expect(await limited.json()).toEqual({ error: webinarCopy[locale].errors.rateLimited });
    api.mockResolvedValueOnce(new Response(null, { status: 500 }))
      .mockResolvedValueOnce(Response.json(null)).mockRejectedValueOnce(new Error('offline'));
    for (let i = 0; i < 3; i++) {
      const failed = await submit({ locale });
      expect(failed.status).toBe(503);
      expect(await failed.json()).toEqual({ error: webinarCopy[locale].errors.unsaved });
    }
  });

  it('does not write for hidden fields, invalid names or expired events', async () => {
    expect((await submit({ website: 'spam' })).status).toBe(200);
    expect((await submit({ name: ' ' })).status).toBe(400);
    vi.setSystemTime(WEBINAR.endsAt);
    expect((await submit()).status).toBe(410);
    expect(api).not.toHaveBeenCalled();
  });

  it('accepts partial company details and rejects invalid values before saving', async () => {
    api.mockImplementation(async () => Response.json('saved'));
    for (const values of [{ companyRole: 'owner' }, { companyName: ' Studio ' }]) {
      expect((await submit(values)).status).toBe(200);
    }
    expect(api.mock.calls[0][0]).toContain('/rpc/register_webinar_with_company');
    expect(JSON.parse(String(api.mock.calls[0][1]?.body))).toMatchObject({p_company_name:null, p_company_role:'owner'});
    expect(JSON.parse(String(api.mock.calls[1][1]?.body))).toMatchObject({p_company_name:'Studio', p_company_role:null});
    for (const values of [{companyRole:'invalid'}, {companyName:'x'.repeat(121)}, {companyName:1}]) {
      expect((await submit(values)).status).toBe(400);
    }
    expect(api).toHaveBeenCalledTimes(2);
  });

  it('fails closed if Supabase is not configured', async () => {
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', '');
    expect((await submit()).status).toBe(503);
    expect(api).not.toHaveBeenCalled();
  });
});
