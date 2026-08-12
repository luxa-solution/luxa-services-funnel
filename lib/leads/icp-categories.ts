import type { Industry } from '@/lib/analytics/events';

export const publicIcpCategories = [
	{ value: 'hospital', label: 'Hospitals', labelAr: 'المستشفيات' },
	{ value: 'school', label: 'Schools', labelAr: 'المدارس' },
	{ value: 'logistics', label: 'Logistics companies', labelAr: 'شركات الخدمات اللوجستية' },
	{
		value: 'digital_marketing_agency',
		label: 'Digital marketing agencies',
		labelAr: 'وكالات التسويق الرقمي',
	},
	{ value: 'clinic', label: 'Clinics', labelAr: 'العيادات' },
	{
		value: 'online_learning_platform',
		label: 'Online learning platforms',
		labelAr: 'منصات التعلم عبر الإنترنت',
	},
	{
		value: 'supply_chain',
		label: 'Supply chain businesses',
		labelAr: 'شركات سلاسل الإمداد',
	},
	{
		value: 'factory_manufacturing',
		label: 'Factories & manufacturing',
		labelAr: 'المصانع والتصنيع',
	},
	{
		value: 'real_estate_property_management',
		label: 'Real estate & property management',
		labelAr: 'العقارات وإدارة الممتلكات',
	},
	{ value: 'oil_gas', label: 'Oil & gas firms', labelAr: 'شركات النفط والغاز' },
	{ value: 'other', label: 'Other industry', labelAr: 'قطاع آخر' },
] as const;

export type PublicIcpCategory = (typeof publicIcpCategories)[number]['value'];

const publicIcpCategoryValues = new Set<string>(
	publicIcpCategories.map(({ value }) => value),
);

export function isPublicIcpCategory(value: unknown): value is PublicIcpCategory {
	return typeof value === 'string' && publicIcpCategoryValues.has(value);
}

export function getPublicIcpCategoryLabel(
	value: PublicIcpCategory,
	locale: 'en' | 'ar',
) {
	const option = publicIcpCategories.find((candidate) => candidate.value === value);
	return locale === 'ar' ? option?.labelAr : option?.label;
}

export function getAnalyticsIndustry(value: PublicIcpCategory): Industry {
	if (value === 'school' || value === 'online_learning_platform') return 'education';
	if (value === 'hospital' || value === 'clinic') return 'healthcare_training';
	if (value === 'other') return 'other';
	return 'business_operations';
}
