import { isPublicIcpCategory } from '../../data/icp-categories';
import { enquiryProjectTypes } from '../../data/audit';

export type EnquiryFields = {
	name: string;
	email: string;
	need: string;
	industry: string;
	note: string;
	company: string;
};
export type EnquiryFieldError = 'required' | 'email' | 'too_long';

export function validateEnquiryFields(
	values: EnquiryFields,
	mode: 'hero' | 'needs' | 'contact',
) {
	const errors: Partial<Record<keyof EnquiryFields, EnquiryFieldError>> = {};
	if (mode !== 'needs') {
		if (!values.name.trim()) errors.name = 'required';
		else if (values.name.trim().length > 120) errors.name = 'too_long';
		if (!values.email.trim()) errors.email = 'required';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
			errors.email = 'email';
		else if (values.email.trim().length > 254) errors.email = 'too_long';
		if (values.company.trim().length > 160) errors.company = 'too_long';
	}
	if (mode !== 'contact') {
		if (!isPublicIcpCategory(values.industry)) errors.industry = 'required';
		if (!enquiryProjectTypes.some((value) => value === values.need))
			errors.need = 'required';
		if (values.note.length > 1000) errors.note = 'too_long';
	}
	return errors;
}
