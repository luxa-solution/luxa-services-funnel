import { describe, expect, it } from 'vitest';
import { publicIcpCategories } from '../../data/icp-categories';
import { validateEnquiryFields, type EnquiryFields } from './enquiry-fields';

const valid: EnquiryFields = {
	name: 'Alex',
	email: 'alex@example.com',
	industry: 'school',
	need: 'Not sure',
	note: '',
	company: '',
};
describe('enquiry field validation', () => {
	it('accepts all public segments and uncertain platform needs', () => {
		for (const category of publicIcpCategories)
			expect(
				validateEnquiryFields({ ...valid, industry: category.value }, 'hero'),
			).toEqual({});
	});
	it('focuses missing hero fields in their visual order', () => {
		expect(
			Object.keys(
				validateEnquiryFields(
					{ ...valid, name: '', email: '', industry: '', need: '' },
					'hero',
				),
			),
		).toEqual(['name', 'email', 'industry', 'need']);
	});
	it('does not demand contact details during the needs step', () => {
		expect(
			validateEnquiryFields({ ...valid, name: '', email: '' }, 'needs'),
		).toEqual({});
	});
	it('rejects internal classification and invalid email', () => {
		expect(
			validateEnquiryFields(
				{ ...valid, industry: 'not_icp', email: 'bad' },
				'hero',
			),
		).toEqual({ email: 'email', industry: 'required' });
	});
	it('bounds optional text without requiring it', () => {
		expect(
			validateEnquiryFields({ ...valid, note: 'x'.repeat(1001) }, 'needs'),
		).toEqual({ note: 'too_long' });
		expect(
			validateEnquiryFields({ ...valid, company: 'x'.repeat(161) }, 'contact'),
		).toEqual({ company: 'too_long' });
	});
});
