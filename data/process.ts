import type { ProcessStep } from '@/types/marketing';

export const processSteps: ProcessStep[] = [
	{
		title: 'Platform Audit',
		description:
			'We review your current workflow, tools, roles, and operational pain to find the highest-leverage platform opportunity.',
		deliverable: 'Audit findings and a recommended build path',
	},
	{
		title: 'System Blueprint',
		description:
			'We map the system before anyone writes code: user roles, data model, workflows, integrations, and scope boundaries.',
		deliverable: 'A scoped blueprint with roles, workflows, and phases',
	},
	{
		title: 'UX/UI Design',
		description:
			'We design the actual screens your team and users will work in every day — admin views, portals, and reporting surfaces.',
		deliverable: 'Clickable interface designs for every core workflow',
	},
	{
		title: 'Development',
		description:
			'We build in structured milestones with working software you can review, not a black box that appears at the end.',
		deliverable: 'Working platform builds at each milestone',
	},
	{
		title: 'Testing & Launch',
		description:
			'We test roles, permissions, payments, and workflows against real scenarios before your team depends on the system.',
		deliverable: 'A launched platform with verified core workflows',
	},
	{
		title: 'Care Plan & Iteration',
		description:
			'Platforms evolve with the business. We support, monitor, and extend the system as workflows and teams grow.',
		deliverable: 'An ongoing improvement and support plan',
	},
];
