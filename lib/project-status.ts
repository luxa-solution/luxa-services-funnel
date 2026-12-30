import { funnelImprovements } from '@/data/funnel-improvements';
import type { Project } from '@/data/projects';
import type { Locale } from '@/lib/locale';

export function projectStatusLabel(status: Project['status'], locale: Locale) {
	const copy = funnelImprovements[locale];
	return {
		Completed: copy.completed,
		Ongoing: copy.ongoing,
		'In development': copy.inDevelopment,
	}[status];
}
