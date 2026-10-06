const KEY = 'luxa:booking-prefill';
const MAX_AGE = 15 * 60 * 1000;
export type BookingPrefill = { name?: string; email?: string };

export function saveBookingPrefill(prefill: BookingPrefill) {
	try {
		if (!prefill.name || !prefill.email) {
			sessionStorage.removeItem(KEY);
			return;
		}
		sessionStorage.setItem(
			KEY,
			JSON.stringify({ ...prefill, expires: Date.now() + MAX_AGE }),
		);
	} catch {
		/* Booking navigation must work when storage is unavailable. */
	}
}

export function readBookingPrefill(): BookingPrefill {
	try {
		const raw = sessionStorage.getItem(KEY);
		if (!raw) return {};
		const value = JSON.parse(raw);
		if (
			typeof value.expires !== 'number' ||
			value.expires < Date.now() ||
			value.expires > Date.now() + MAX_AGE ||
			typeof value.name !== 'string' ||
			value.name.length > 120 ||
			typeof value.email !== 'string' ||
			value.email.length > 254
		) {
			sessionStorage.removeItem(KEY);
			return {};
		}
		return { name: value.name, email: value.email };
	} catch {
		return {};
	}
}
