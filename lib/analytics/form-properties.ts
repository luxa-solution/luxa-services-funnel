import type {
	BudgetRange,
	FormFieldCategory,
	ProjectType,
	Timeline,
} from './events';

export const projectTypeValues = [
	'lms',
	'dashboard',
	'internal_tool',
	'saas_portal',
	'rebuild',
	'not_sure',
] as const satisfies readonly ProjectType[];

export const budgetRangeValues = [
	'audit_first',
	'starter',
	'focused',
	'expanded',
] as const satisfies readonly BudgetRange[];

export const timelineValues = [
	'immediate',
	'this_quarter',
	'next_quarter',
	'researching',
] as const satisfies readonly Timeline[];

const validationFieldCategories = [
	'contact',
	'platform',
	'free_text',
	'readiness',
	'next_step',
] as const satisfies readonly FormFieldCategory[];

export function getStableOptionValue<T extends string>(
	selection: string,
	localizedOptions: readonly string[],
	stableValues: readonly T[],
) {
	const index = localizedOptions.indexOf(selection);
	return index >= 0 ? stableValues[index] : undefined;
}

export function getValidationFieldCategory(step: number): FormFieldCategory {
	return validationFieldCategories[step] ?? 'next_step';
}
