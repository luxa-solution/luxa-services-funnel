import { HeadingAccent } from '@/components/marketing/heading-accent';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { BookingCalendar } from '@/components/audit/booking';
import { SectionWrapper } from '@/components/marketing/section-wrapper';
import { enquiryCopy } from '@/data/audit';
import { getServerLocale } from '@/lib/locale-server';

export const metadata = pageMetadata(
	'/book-call',
	'Book a Platform Audit',
	'Book a Platform Audit with Luxa to discuss what you want to build or improve, the tools you use today, and where to start.',
);
export default async function BookCallPage() {
	const locale = await getServerLocale();
	const copy = enquiryCopy[locale];
	return (
		<SectionWrapper patterned spacing='compact' reveal={false}>
			<div className='mx-auto max-w-5xl'>
				<h1 className='vh-page-title '>
					<HeadingAccent>{copy.book}</HeadingAccent>
				</h1>
				<p className='mt-4 max-w-2xl leading-7 text-muted-foreground'>
					{copy.bookingDescription}
				</p>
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
