import type { Metadata } from 'next';
import { AuditForm } from '@/components/audit/audit-form';
import { BookingButton } from '@/components/audit/booking';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { enquiryCopy } from '@/data/audit';
import { getServerLocale } from '@/lib/locale-server';
import { AuditScope } from '@/components/marketing/audit-scope';

export const metadata: Metadata = {
	title: 'Platform Audit',
	description:
		'Send a short Luxa Platform Audit enquiry or book a call directly to discuss your workflows and the next step.',
};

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
				<h1 className='vh-page-title mt-5'>{copy.pageTitle}</h1>
				<p className='mt-6 max-w-lg leading-7 text-muted-foreground'>
					{copy.pageDescription}
				</p>
				<p className='mt-7 text-sm leading-6 text-muted-foreground'>
					{copy.directHint}
				</p>
				<BookingButton className='mt-4 h-12 w-full sm:w-auto' />
			</div>
			<div>
				<AuditForm />
			</div>
			<div className='lg:col-span-2'><AuditScope locale={locale} /></div>
		</SectionWrapper>
	);
}
