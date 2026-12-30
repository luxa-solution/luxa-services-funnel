import { describe, expect, it } from 'vitest';

import { WEBINAR, normaliseEmail, timeLeft } from './webinar';

describe('timeLeft', () => {
	it('splits the wait into days, hours, minutes and seconds', () => {
		const wait = ((2 * 24 + 3) * 60 + 4) * 60 + 5;
		expect(timeLeft(WEBINAR.startsAt - wait * 1000)).toEqual({
			days: 2,
			hours: 3,
			minutes: 4,
			seconds: 5,
		});
	});

	it('shows the last second until the start, and never goes below zero', () => {
		expect(timeLeft(WEBINAR.startsAt - 1).seconds).toBe(1);
		expect(timeLeft(WEBINAR.startsAt + 5000)).toEqual({
			days: 0,
			hours: 0,
			minutes: 0,
			seconds: 0,
		});
	});
});

describe('normaliseEmail', () => {
	it('trims and lowercases an address', () => {
		expect(normaliseEmail('  Ada@Example.COM ')).toBe('ada@example.com');
	});

	it.each(['', 'ada', 'ada@example', 'a b@example.com', `${'a'.repeat(250)}@b.co`])(
		'rejects %j',
		(value) => {
			expect(normaliseEmail(value)).toBeNull();
		},
	);
});
