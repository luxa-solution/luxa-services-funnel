import type { Locale } from '@/lib/locale';

export const workCategoryIds = [
	'education',
	'logistics',
	'internal_systems',
	'saas',
	'web_platforms',
] as const;
export type WorkCategory = (typeof workCategoryIds)[number];
export type WorkFilter = 'featured' | WorkCategory;

export const workCategoryLabels: Record<Locale, Record<WorkFilter, string>> = {
	en: {
		featured: 'Featured',
		education: 'Education & LMS',
		logistics: 'Logistics & Operations',
		internal_systems: 'Internal Systems',
		saas: 'SaaS & Startups',
		web_platforms: 'Web Platforms',
	},
	ar: {
		featured: 'مختارات',
		education: 'التعليم والتعلّم',
		logistics: 'الخدمات اللوجستية',
		internal_systems: 'الأنظمة الداخلية',
		saas: 'المنتجات الناشئة',
		web_platforms: 'منصات الويب',
	},
};
