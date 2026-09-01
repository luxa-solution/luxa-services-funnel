export const icpCategories = [
	{ value: 'hospital', label: 'Hospitals', labelAr: 'المستشفيات' },
	{ value: 'school', label: 'Schools', labelAr: 'المدارس' },
	{
		value: 'logistics',
		label: 'Logistics companies',
		labelAr: 'شركات الخدمات اللوجستية',
	},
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
	{
		value: 'oil_gas',
		label: 'Oil & gas firms',
		labelAr: 'شركات النفط والغاز',
	},
	{
		value: 'other',
		label: 'Other / needs review',
		publicLabel: 'Other industry',
		labelAr: 'قطاع آخر / يحتاج إلى مراجعة',
		publicLabelAr: 'قطاع آخر',
	},
	{
		value: 'not_icp',
		label: 'Not ICP / disqualified',
		labelAr: 'غير مؤهل / مستبعد',
	},
] as const;

export type IcpCategory = (typeof icpCategories)[number]['value'];
export type PublicIcpCategory = Exclude<IcpCategory, 'not_icp'>;

export const publicIcpCategories = icpCategories.filter(
	(category): category is Exclude<(typeof icpCategories)[number], { value: 'not_icp' }> =>
		category.value !== 'not_icp',
);

export const targetIcpCategories = publicIcpCategories.filter(
	(category) => category.value !== 'other',
);

const publicIcpCategoryValues = new Set<string>(
	publicIcpCategories.map(({ value }) => value),
);

export function isIcpCategory(value: unknown): value is IcpCategory {
	return (
		typeof value === 'string' &&
		icpCategories.some((category) => category.value === value)
	);
}

export function isPublicIcpCategory(value: unknown): value is PublicIcpCategory {
	return typeof value === 'string' && publicIcpCategoryValues.has(value);
}

export function getIcpCategoryLabel(value: IcpCategory, locale: 'en' | 'ar') {
	const category = icpCategories.find((candidate) => candidate.value === value);
	return locale === 'ar' ? category?.labelAr : category?.label;
}

export function getPublicIcpCategoryLabel(
	value: PublicIcpCategory,
	locale: 'en' | 'ar',
) {
	const category = publicIcpCategories.find((candidate) => candidate.value === value);
	if (!category) return undefined;
	if (locale === 'ar') {
		return 'publicLabelAr' in category ? category.publicLabelAr : category.labelAr;
	}
	return 'publicLabel' in category ? category.publicLabel : category.label;
}
