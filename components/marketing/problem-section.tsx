import { ArrowRightIcon } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Locale } from '@/lib/locale';
import { visualDirection } from '@/data/visual-direction';
import { SectionWrapper } from './section-wrapper';
export function ProblemSection({ locale }: { locale: Locale }) {
	const copy = visualDirection[locale].problem;
	return (
		<SectionWrapper reveal={false} className='py-20 md:py-28'>
			<div data-reveal className='mx-auto max-w-3xl text-center'>
				<h2 className='editorial-title'>
					{copy.title}
					<span className='display-accent block'>{copy.accent}</span>
				</h2>
				<p className='vh-supporting mx-auto mt-6 max-w-2xl'>
					{copy.description}
				</p>
			</div>
			<div className='workflow-story mx-auto mt-12 max-w-5xl'>
				<div data-reveal>
					<p className='mb-5 text-sm font-medium text-muted-foreground'>
						{copy.before}
					</p>
					<div className='workflow-fragments'>
						{copy.fragments.map((label, i) => (
							<span
								key={label}
								style={
									{ '--fragment-angle': (i - 1) * 3 + 'deg' } as CSSProperties
								}
							>
								{label}
							</span>
						))}
					</div>
				</div>
				<ArrowRightIcon
					data-reveal
					className='workflow-arrow rtl-flip size-6 text-brand-readable'
					aria-hidden
				/>
				<div data-reveal>
					<p className='mb-5 text-sm font-medium text-brand-readable'>
						{copy.after}
					</p>
					<ol className='workflow-connected'>
						{copy.connected.map((label, i) => (
							<li key={label}>
								<span
									className='font-mono text-xs text-brand-readable'
									aria-hidden
								>
									0{i + 1}
								</span>
								{label}
							</li>
						))}
					</ol>
				</div>
			</div>
			<p className='mt-5 text-center text-xs leading-5 text-muted-foreground'>
				{copy.note}
			</p>
		</SectionWrapper>
	);
}
