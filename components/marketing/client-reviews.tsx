import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';

import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { getReviews, reviewCopy, type ClientReview } from '@/data/reviews';
import type { Locale } from '@/lib/locale';

function Attribution({
	review,
	locale,
}: {
	review: ClientReview;
	locale: Locale;
}) {
	const { translated } = reviewCopy[locale];
	return (
		<figcaption className='mt-6 text-sm leading-6'>
			<span className='block font-semibold'>{review.name}</span>
			<span className='block text-muted-foreground'>{review.role}</span>
			{translated && (
				<span className='mt-1 block text-xs text-muted-foreground'>
					{translated}
				</span>
			)}
		</figcaption>
	);
}

export function ClientReviews({ locale }: { locale: Locale }) {
	const reviews = getReviews(locale);
	const copy = reviewCopy[locale];
	if (!reviews.length) return null;

	return (
		<SectionWrapper reveal={false} aria-labelledby='client-reviews-title'>
			<h2 data-reveal id='client-reviews-title' className='editorial-title'>
				{copy.title}
			</h2>
			<ul className='mt-10 grid gap-12 md:grid-cols-2 md:gap-16'>
				{reviews.map((review) => (
					<li
						key={review.projectSlug}
						data-reveal
						className='flex flex-col items-start border-s-2 border-primary ps-6'
					>
						<figure>
							<blockquote className='text-lg leading-8 md:text-xl md:leading-9'>
								<p>{review.excerpt}</p>
							</blockquote>
							<Attribution review={review} locale={locale} />
						</figure>
						<Link
							href={'/case-studies/' + review.projectSlug}
							className='editorial-link mt-3 text-sm'
							data-project={review.projectSlug}
						>
							{copy.link}
							<span className='sr-only'>: {review.name}</span>
							<ArrowUpRightIcon className='rtl-flip size-4' aria-hidden />
						</Link>
					</li>
				))}
			</ul>
		</SectionWrapper>
	);
}

export function ProjectReview({
	projectSlug,
	locale,
}: {
	projectSlug: string;
	locale: Locale;
}) {
	const review = getReviews(locale).find(
		(item) => item.projectSlug === projectSlug,
	);
	if (!review) return null;

	return (
		<figure className='mt-10 border-s-2 border-primary ps-6'>
			<blockquote className='space-y-4 leading-7'>
				{review.full.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</blockquote>
			<Attribution review={review} locale={locale} />
		</figure>
	);
}
