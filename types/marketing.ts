export type CTA = {
	label: string;
	href: string;
};

export type NavItem = {
	label: string;
	href: string;
	description?: string;
	items?: NavItem[];
};

export type FooterGroup = {
	label: string;
	items: NavItem[];
};

export type WorkflowStep = {
	label: string;
	detail: string;
};

export type Solution = {
	slug: string;
	title: string;
	shortTitle: string;
	href: string;
	summary: string;
	idealFor: string[];
	hero: {
		eyebrow: string;
		title: string;
		description: string;
	};
	audience: string[];
	problems: { title: string; description: string }[];
	modules: { title: string; description: string }[];
	workflow: {
		title: string;
		steps: WorkflowStep[];
	};
	pricingNote: string;
	auditNote: string;
};

export type Industry = {
	slug: string;
	title: string;
	href: string;
	summary: string;
	commonNeeds: string[];
	hero: {
		eyebrow: string;
		title: string;
		description: string;
	};
	pains: { title: string; description: string }[];
	solutionSlugs: string[];
	modules: string[];
	workflow: {
		title: string;
		steps: WorkflowStep[];
	};
	caseStudySlug?: string;
	auditNote: string;
};

export type CaseStudy = {
	slug: string;
	title: string;
	href: string;
	liveUrl?: string;
	industry: string;
	projectType: string;
	summary: string;
	outcomes: string[];
	context: string;
	problem: string;
	constraints: string[];
	designed: string;
	built: string;
	modules: string[];
	stack: string[];
	meaning: string;
	/** Adapts the shared screenshot treatment for naturally dark product UIs. */
	imageTreatment?: 'default' | 'dark-ui';
	/** Product screenshot used as visual proof (cards + detail page). */
	image: {
		src: string;
		alt: string;
	};
	snapshots?: {
		src: string;
		alt: string;
		caption: string;
	}[];
};

export type PricingRange = {
	id: 'audit' | 'starter' | 'focused' | 'expanded';
	name: string;
	range: string;
	description: string;
	bestFor: string[];
	includes: string[];
};

export type FAQ = {
	question: string;
	answer: string;
};

export type ProcessStep = {
	title: string;
	description: string;
	deliverable: string;
};

export type StackItem = {
	title: string;
	description: string;
};
