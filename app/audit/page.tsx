import { HeadingAccent } from '@/components/marketing/heading-accent';
import { pageMetadata } from '@/lib/seo';
import { AuditForm } from '@/components/audit/audit-form';
import { BookingButton } from '@/components/audit/booking';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { enquiryCopy } from '@/data/audit';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/audit',
	'Platform Audit',
	'Send a short Luxa Platform Audit enquiry or book a call directly to discuss your workflows and the next step.',
);

export default async function AuditPage() {
	const locale = await getServerLocale();
	const copy = enquiryCopy[locale];
	return (
		<SectionWrapper
			patterned
			reveal={false}
			className='grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20'
			spacing='compact'
		>
			<div className='lg:pt-6'>
				<p className='text-xs font-semibold tracking-[0.14em] text-brand-readable uppercase'>
					{copy.eyebrow}
				</p>
				<h1 className='vh-page-title mt-5'>
					<HeadingAccent>{copy.pageTitle}</HeadingAccent>
				</h1>
				<p className='mt-6 max-w-lg leading-7 text-muted-foreground'>
					{copy.pageDescription}
				</p>
				<ol className='mt-8 hidden lg:block divide-y divide-border border-y border-border'>
					{copy.benefits.map((benefit, index) => (
						<li key={benefit} className='flex gap-4 py-4 text-sm'>
							<span className='font-mono text-xs text-brand-readable'>
								0{index + 1}
							</span>
							{benefit}
						</li>
					))}
				</ol>
				<p className='mt-7 text-sm leading-6 text-muted-foreground'>
					{copy.directHint}
				</p>
				<BookingButton className='mt-4 h-12 w-full sm:w-auto' />
			</div>
			<div>
				<AuditForm />
			</div>
		</SectionWrapper>
	);
}
