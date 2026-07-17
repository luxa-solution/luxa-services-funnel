import { describe, expect, it } from 'vitest';

import { recentLeadSubmissionsQuery } from './lead-queries';

describe('recentLeadSubmissionsQuery', () => {
	it('limits website submissions for the hashed source and time window', () => {
		const since = new Date('2026-07-17T08:30:00.000Z');
		const query = recentLeadSubmissionsQuery('source-hash', since);

		expect(Object.fromEntries(query)).toEqual({
			select: 'id',
			origin: 'eq.website',
			source_hash: 'eq.source-hash',
			created_at: 'gte.2026-07-17T08:30:00.000Z',
			limit: '5',
		});
	});
});
