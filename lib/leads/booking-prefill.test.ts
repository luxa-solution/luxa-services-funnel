import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readBookingPrefill, saveBookingPrefill } from './booking-prefill';

describe('booking contact handoff', () => {
	beforeEach(() => {
		const values = new Map<string, string>();
		vi.stubGlobal('sessionStorage', {
			getItem: (key: string) => values.get(key) ?? null,
			setItem: (key: string, value: string) => values.set(key, value),
			removeItem: (key: string) => values.delete(key),
		});
		vi.useFakeTimers();
	});
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.useRealTimers();
	});
	it('prefills only the current tab and expires after fifteen minutes', () => {
		saveBookingPrefill({ name: 'Alex', email: 'alex@example.com' });
		expect(readBookingPrefill()).toEqual({
			name: 'Alex',
			email: 'alex@example.com',
		});
		vi.advanceTimersByTime(15 * 60 * 1000 + 1);
		expect(readBookingPrefill()).toEqual({});
	});
	it('clears contact details when booking without a prior enquiry', () => {
		saveBookingPrefill({ name: 'Alex', email: 'alex@example.com' });
		saveBookingPrefill({});
		expect(readBookingPrefill()).toEqual({});
	});
	it('keeps navigation usable with blocked or malformed storage', () => {
		sessionStorage.setItem('luxa:booking-prefill', 'invalid');
		expect(readBookingPrefill()).toEqual({});
		vi.stubGlobal('sessionStorage', {
			getItem: () => {
				throw new Error('blocked');
			},
			setItem: () => {
				throw new Error('blocked');
			},
		});
		expect(() =>
			saveBookingPrefill({ name: 'Alex', email: 'alex@example.com' }),
		).not.toThrow();
		expect(readBookingPrefill()).toEqual({});
	});
});
