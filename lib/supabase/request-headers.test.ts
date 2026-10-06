import { describe, expect, it } from 'vitest';

import { supabaseRequestHeaders } from './request-headers';

describe('supabaseRequestHeaders', () => {
	it('uses opaque Supabase secret keys only as the API key', () => {
		expect(supabaseRequestHeaders('sb_secret_example')).toEqual({
			apikey: 'sb_secret_example',
			Accept: 'application/json',
			'Content-Type': 'application/json',
		});
	});

	it('retains bearer authorization for legacy JWT service-role keys', () => {
		expect(supabaseRequestHeaders('eyJ.example', 'return=representation')).toEqual({
			apikey: 'eyJ.example',
			Authorization: 'Bearer eyJ.example',
			Accept: 'application/json',
			'Content-Type': 'application/json',
			Prefer: 'return=representation',
		});
	});
});
