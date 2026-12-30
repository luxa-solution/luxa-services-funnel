import { describe, expect, it } from 'vitest';

import { projects } from './projects';
import { getReviews } from './reviews';

describe('client reviews', () => {
	it.each(['en', 'ar'] as const)('quotes the full %s review exactly', (locale) => {
		for (const review of getReviews(locale)) {
			expect(review.full.join(' ')).toContain(review.excerpt);
		}
	});

	it('links every review to a public project', () => {
		const slugs = projects.map((project) => project.slug);
		for (const review of getReviews('en')) {
			expect(slugs).toContain(review.projectSlug);
		}
	});
});
