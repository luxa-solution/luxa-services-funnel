import {
	isPublicIcpCategory,
	type PublicIcpCategory,
} from '../../data/icp-categories';

const AUDIT_DRAFT_KEY = 'luxa:platform-audit-draft';
const AUDIT_DRAFT_MAX_AGE_MS = 24 * 60 * 60 * 1000;

export const homepageProjectTypes = [
	'LMS',
	'Dashboard',
	'Internal Tool',
	'SaaS Portal',
	'Rebuild',
] as const;

export type HomepageProjectType = (typeof homepageProjectTypes)[number];

export type HomepageAuditDraft = {
	version: 1 | 2;
	locale: 'en' | 'ar';
	name: string;
	email: string;
	company: string;
	projectType: HomepageProjectType;
	icp_category: PublicIcpCategory | null;
	createdAt: number;
};

type HomepageAuditDraftInput = Omit<
	HomepageAuditDraft,
	'version' | 'createdAt' | 'icp_category'
> & { icp_category: PublicIcpCategory };

function boundedText(value: unknown, maximum: number) {
	if (typeof value !== 'string') return null;
	const normalized = value.replace(/\0/g, '').trim();
	return normalized && normalized.length <= maximum ? normalized : null;
}

export function parseHomepageAuditDraft(
	value: unknown,
	now = Date.now(),
): HomepageAuditDraft | null {
	if (!value || typeof value !== 'object') return null;
	const candidate = value as Record<string, unknown>;
	const name = boundedText(candidate.name, 120);
	const email = boundedText(candidate.email, 254)?.toLowerCase();
	const company = boundedText(candidate.company, 160);
	const projectType = candidate.projectType;
	const icpCategory = candidate.icp_category;
	const createdAt = candidate.createdAt;

	if (
		(candidate.version !== 1 && candidate.version !== 2) ||
		(candidate.locale !== 'en' && candidate.locale !== 'ar') ||
		!name ||
		!email ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
		!company ||
		!homepageProjectTypes.includes(projectType as HomepageProjectType) ||
		(candidate.version === 2 && !isPublicIcpCategory(icpCategory)) ||
		typeof createdAt !== 'number' ||
		!Number.isFinite(createdAt) ||
		createdAt > now ||
		now - createdAt > AUDIT_DRAFT_MAX_AGE_MS
	) {
		return null;
	}

	return {
		version: 1,
		locale: candidate.locale,
		name,
		email,
		company,
		projectType: projectType as HomepageProjectType,
		icp_category: isPublicIcpCategory(icpCategory) ? icpCategory : null,
		createdAt,
	};
}

export function saveHomepageAuditDraft(draft: HomepageAuditDraftInput) {
	const validated = parseHomepageAuditDraft({
		...draft,
		version: 2,
		createdAt: Date.now(),
	});
	if (!validated) return false;

	try {
		window.sessionStorage.setItem(AUDIT_DRAFT_KEY, JSON.stringify(validated));
		return true;
	} catch {
		return false;
	}
}

export function readHomepageAuditDraft() {
	try {
		const stored = window.sessionStorage.getItem(AUDIT_DRAFT_KEY);
		if (!stored) return null;
		const validated = parseHomepageAuditDraft(JSON.parse(stored));
		if (!validated) window.sessionStorage.removeItem(AUDIT_DRAFT_KEY);
		return validated;
	} catch {
		return null;
	}
}

export function clearHomepageAuditDraft() {
	try {
		window.sessionStorage.removeItem(AUDIT_DRAFT_KEY);
	} catch {
		// Storage can be unavailable in privacy-restricted browsing contexts.
	}
}
