import { describe, expect, it } from 'vitest';

import { parseHomepageAuditDraft } from './audit-draft';

const now = new Date('2026-07-17T12:00:00Z').getTime();
const validDraft = {
	version: 2,
	locale: 'en',
	name: ' Alex Rivera ',
	email: 'Alex@Example.com',
	company: 'Acme',
	projectType: 'Dashboard',
	icp_category: 'hospital',
	createdAt: now - 1000,
};

describe('homepage audit draft', () => {
	it('normalizes a valid, recent draft', () => {
			expect(parseHomepageAuditDraft(validDraft, now)).toMatchObject({
			name: 'Alex Rivera',
			email: 'alex@example.com',
			projectType: 'Dashboard',
			icp_category: 'hospital',
		});
	});

	it('keeps version-one drafts readable without inventing an ICP', () => {
		expect(
			parseHomepageAuditDraft(
				{ ...validDraft, version: 1, icp_category: undefined },
				now,
			),
		).toMatchObject({ version: 1, icp_category: null });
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

	it('rejects unknown or internal-only ICP values in current drafts', () => {
		expect(
			parseHomepageAuditDraft({ ...validDraft, icp_category: 'not_icp' }, now),
		).toBeNull();
		expect(
			parseHomepageAuditDraft({ ...validDraft, icp_category: 'unknown' }, now),
		).toBeNull();
	});
});
