import type { Locale } from '@/lib/locale';
import { funnelImprovements } from '@/data/funnel-improvements';
import { SectionHeading } from './section-heading';
import { SectionWrapper } from './section-wrapper';
export function ProblemSection({ locale }: { locale: Locale }) {
	const copy = funnelImprovements[locale];
	return (
		<SectionWrapper reveal={false}>
			<SectionHeading
				eyebrow={copy.problemEyebrow}
				title={copy.problemTitle}
				description={copy.problemDescription}
			/>
			<dl className='mt-10 grid gap-x-16 md:grid-cols-2'>
				{copy.problems.map((problem) => (
					<div key={problem.title} className='border-t border-border py-8'>
						<dt className='vh-card-title'>{problem.title}</dt>
						<dd className='mt-4 max-w-lg text-base leading-7 text-muted-foreground'>
							{problem.description}
						</dd>
					</div>
				))}
			</dl>
		</SectionWrapper>
	);
}
