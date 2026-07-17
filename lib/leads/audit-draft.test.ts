import { describe, expect, it } from 'vitest';

import { parseHomepageAuditDraft } from './audit-draft';

const now = new Date('2026-07-17T12:00:00Z').getTime();
const validDraft = {
	version: 1,
	locale: 'en',
	name: ' Alex Rivera ',
	email: 'Alex@Example.com',
	company: 'Acme',
	projectType: 'Dashboard',
	createdAt: now - 1000,
};

describe('homepage audit draft', () => {
	it('normalizes a valid, recent draft', () => {
		expect(parseHomepageAuditDraft(validDraft, now)).toMatchObject({
			name: 'Alex Rivera',
			email: 'alex@example.com',
			projectType: 'Dashboard',
		});
	});

	it('rejects expired drafts and unsupported project types', () => {
		expect(
			parseHomepageAuditDraft(
				{ ...validDraft, createdAt: now - 24 * 60 * 60 * 1000 - 1 },
				now,
			),
		).toBeNull();
		expect(
			parseHomepageAuditDraft({ ...validDraft, projectType: 'Anything' }, now),
		).toBeNull();
	});

	it('rejects malformed contact details', () => {
		expect(
			parseHomepageAuditDraft({ ...validDraft, email: 'not-an-email' }, now),
		).toBeNull();
		expect(
			parseHomepageAuditDraft({ ...validDraft, name: 'x'.repeat(121) }, now),
		).toBeNull();
	});
});
