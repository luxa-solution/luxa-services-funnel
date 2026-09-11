import type { ProcessStep } from '@/types/marketing';

export const processSteps: ProcessStep[] = [
	{
		title: 'Platform Audit',
		description:
			'We ask how a task works today, who handles it, and where the tools make it harder. Together, we identify what needs a closer look.',
		deliverable: 'Audit findings and a recommended build path',
	},
	{
		title: 'System Blueprint',
		description:
			'We agree on what to build, what information it needs, who can use it, and how it connects to your existing tools.',
		deliverable: 'A scoped blueprint with roles, workflows, and phases',
	},
	{
		title: 'UX/UI Design',
		description:
			'We design the screens your team and users will work with, then review how the main tasks fit together.',
		deliverable: 'Clickable interface designs for every core workflow',
	},
	{
		title: 'Development',
		description:
			'We build in milestones and show you working software as we go, so you can review progress and raise questions early.',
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
