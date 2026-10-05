import type { CtaLabel } from './events';

export const scrollMilestones = [25, 50, 75, 100] as const;
export type ScrollMilestone = (typeof scrollMilestones)[number];

const socialHosts = new Set([
	'linkedin.com',
	'www.linkedin.com',
	'x.com',
	'www.x.com',
	'twitter.com',
	'www.twitter.com',
	'instagram.com',
	'www.instagram.com',
	'facebook.com',
	'www.facebook.com',
]);

function isScheduleLink(url: URL) {
	return /(^|\.)calendly\.com$/i.test(url.hostname);
}

export function getCtaLabel(url: URL): CtaLabel | null {
	if (url.hash === '#selected-work') return 'case_studies';
	if (url.protocol === 'mailto:') return 'email';
	if (isScheduleLink(url)) return 'schedule_call';
	if (url.pathname === '/audit') return 'platform_audit';
	if (url.pathname === '/book-call') return 'book_call';
	if (url.pathname === '/pricing') return 'pricing_guidance';
	if (url.pathname === '/case-studies') return 'case_studies';
	if (url.pathname.startsWith('/case-studies/')) return 'case_study';
	if (url.pathname === '/solutions' || url.pathname.startsWith('/solutions/'))
		return 'solution';
	return null;
}

export function getOutboundLinkType(url: URL, origin: string) {
	if (
		url.origin === origin ||
		url.protocol === 'mailto:' ||
		isScheduleLink(url)
	) {
		return null;
	}
	return socialHosts.has(url.hostname)
		? ('social' as const)
		: ('partner' as const);
}

export function getUnreachedScrollMilestones(
	scrollTop: number,
	scrollHeight: number,
	viewportHeight: number,
	reached: ReadonlySet<number>,
) {
	const available = scrollHeight - viewportHeight;
	if (available <= 0) return [];
	const depth = Math.min(
		100,
		Math.floor((Math.max(0, scrollTop) / available) * 100),
	);
	return scrollMilestones.filter(
		(milestone) => depth >= milestone && !reached.has(milestone),
	);
}
