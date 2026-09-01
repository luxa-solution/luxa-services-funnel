import { describe, expect, it } from 'vitest';

import {
	getPublicIcpCategoryLabel,
	icpCategories,
	isIcpCategory,
	isPublicIcpCategory,
	publicIcpCategories,
	targetIcpCategories,
} from './icp-categories';

const canonicalValues = [
	'hospital',
	'school',
	'logistics',
	'digital_marketing_agency',
	'clinic',
	'online_learning_platform',
	'supply_chain',
	'factory_manufacturing',
	'real_estate_property_management',
	'oil_gas',
	'other',
	'not_icp',
];

describe('ICP category contract', () => {
	it('matches the dashboard canonical values in order', () => {
		expect(icpCategories.map(({ value }) => value)).toEqual(canonicalValues);
	});

	it('shows every public category but keeps disqualification internal', () => {
		expect(publicIcpCategories).toHaveLength(11);
		expect(targetIcpCategories).toHaveLength(10);
		expect(isPublicIcpCategory('other')).toBe(true);
		expect(isPublicIcpCategory('not_icp')).toBe(false);
		expect(isIcpCategory('not_icp')).toBe(true);
		expect(getPublicIcpCategoryLabel('other', 'en')).toBe('Other industry');
	});
});
