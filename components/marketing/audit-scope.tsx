import { buyerJourney } from '@/data/buyer-journey';
import type { Locale } from '@/lib/locale';

export function AuditScope({ locale }: { locale: Locale }) {
	const copy = buyerJourney[locale];
	return (
		<div>
			<p className='vh-eyebrow'>{locale === 'ar' ? 'تدقيق المنصة' : 'Platform Audit'}</p>
			<h2 className='vh-section-title mt-4 max-w-2xl'>{copy.auditTitle}</h2>
			<p className='vh-supporting mt-4'>{copy.auditDescription}</p>
			<ul className='mt-8 grid gap-8 sm:grid-cols-3'>
				{copy.auditOutputs.map((item) => (
					<li key={item.title} className='border-t border-primary/40 pt-6'>
						<h3 className='vh-card-title'>{item.title}</h3>
						<p className='mt-3 text-sm leading-7 text-muted-foreground'>{item.description}</p>
					</li>
				))}
			</ul>
			<p className='mt-8 max-w-3xl text-sm leading-7 text-muted-foreground'>{copy.auditTerms}</p>
		</div>
	);
}
