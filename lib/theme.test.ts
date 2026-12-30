import { describe, expect, it } from 'vitest';

import { resolveThemePreference } from './theme';

describe('resolveThemePreference', () => {
	it.each([undefined, null, '', 'unknown'])('defaults to dark for %j', (value) => {
		expect(resolveThemePreference(value)).toBe('dark');
	});

	it.each(['light', 'dark', 'system'] as const)('keeps a chosen %s theme', (value) => {
		expect(resolveThemePreference(value)).toBe(value);
	});
});
