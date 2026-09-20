import type { Metadata } from 'next';
import Link from 'next/link';
import { BookingCalendar } from '@/components/audit/booking';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { enquiryCopy } from '@/data/audit';
import { getServerLocale } from '@/lib/locale-server';
import { buyerJourney } from '@/data/buyer-journey';

export const metadata: Metadata = {
	title: 'Book a Platform Audit',
	description:
		'Book a Platform Audit with Luxa to discuss what you want to build or improve, the tools you use today, and where to start.',
};
export default async function BookCallPage() {
	const locale = await getServerLocale();
	const copy = enquiryCopy[locale];
	return (
		<SectionWrapper patterned spacing='compact' reveal={false}>
			<div className='mx-auto max-w-5xl'>
				<h1 className='vh-page-title '>{copy.book}</h1>
				<p className='mt-4 max-w-2xl leading-7 text-muted-foreground'>
					{copy.bookingDescription}
				</p>
				<p className='mt-4 max-w-2xl text-sm leading-7 text-muted-foreground'>{buyerJourney[locale].auditTerms}</p>
				<div className='mt-8 overflow-hidden rounded-none border border-border bg-card shadow-sm'>
					<BookingCalendar />
				</div>
				<Link
					href='/audit'
					className='mt-6 inline-block rounded-none text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring'
				>
					{copy.enquiryLink}
				</Link>
			</div>
		</SectionWrapper>
	);
}
