'use client';

import { useState } from 'react';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Locale } from '@/lib/locale';
import type { Project } from '@/data/projects';
import {
	workCategoryIds,
	workCategoryLabels,
	type WorkFilter,
} from '@/data/work-categories';
import { visualDirection } from '@/data/visual-direction';
import { useTheme } from '@/lib/theme-context';
import { getAnalyticsContext } from '@/lib/analytics/context';
import { trackAnalyticsEvent } from '@/lib/analytics/client';
import { ProjectShowcase } from './project-showcase';

const filters: WorkFilter[] = ['featured', ...workCategoryIds];

export function WorkBrowser({
	projects,
	locale,
	headingLevel = 3,
}: {
	projects: Project[];
	locale: Locale;
	headingLevel?: 2 | 3;
}) {
	const [selected, setSelected] = useState<WorkFilter>('featured');
	const { resolvedTheme } = useTheme();
	const copy = visualDirection[locale].work;
	const matching = (filter: WorkFilter) =>
		projects.filter((project) =>
			filter === 'featured'
				? project.featured
				: project.workCategory === filter,
		);
	return (
		<DirectionProvider direction={locale === 'ar' ? 'rtl' : 'ltr'}>
			<Tabs
				value={selected}
				onValueChange={(value) => {
					const filter = value as WorkFilter;
					if (!filters.includes(filter) || filter === selected) return;
					setSelected(filter);
					trackAnalyticsEvent('work_category_selected', {
						...getAnalyticsContext(locale, resolvedTheme),
						work_category: filter,
					});
				}}
				className='work-browser min-w-0 gap-0'
			>
				<div className='work-category-scroll pb-3'>
					<TabsList
						variant='line'
						aria-label={copy.browse}
						className='work-category-list h-auto justify-start gap-6 p-0'
					>
						{filters.map((filter) => (
							<TabsTrigger
								key={filter}
								value={filter}
								className='work-category-tab h-auto min-h-12 flex-none px-0.5 py-0 text-muted-foreground data-active:text-brand-readable after:bg-primary'
							>
								{workCategoryLabels[locale][filter]}
							</TabsTrigger>
						))}
					</TabsList>
				</div>
				<p
					className='mb-10 mt-3 text-xs text-muted-foreground'
					role='status'
					aria-live='polite'
				>
					{workCategoryLabels[locale][selected]} · {matching(selected).length}{' '}
					{copy.result}
				</p>
				{filters.map((filter) => (
					<TabsContent
						key={filter}
						value={filter}
						keepMounted
						className='work-category-panel min-w-0'
					>
						{matching(filter).map((project, index) => (
							<ProjectShowcase
								key={project.slug}
								project={project}
								reverse={index % 2 === 1}
								locale={locale}
								headingLevel={headingLevel}
							/>
						))}
					</TabsContent>
				))}
			</Tabs>
		</DirectionProvider>
	);
}
