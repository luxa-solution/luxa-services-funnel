import type { Solution } from '@/types/marketing';
import { investmentRanges } from '@/data/business';

export const solutions: Solution[] = [
	{
		slug: 'custom-lms',
		title: 'Custom LMS Platforms',
		shortTitle: 'Custom LMS',
		href: '/solutions/custom-lms',
		summary:
			'Learning platforms built around your cohorts, content model, admin workflows, and learner experience.',
		idealFor: ['Cohort programs', 'Training portals', 'Learner dashboards'],
		hero: {
			eyebrow: 'Custom LMS Platforms',
			title: 'A learning platform shaped around your program, not a template.',
			description:
				'Course businesses, academies, and training companies use Luxa to replace template LMS tools with a platform that matches their delivery model: cohorts, content, payments, staff workflows, and reporting in one system.',
		},
		audience: [
			'Course businesses that have outgrown Teachable, Thinkific, or similar tools',
			'Academies running cohorts, live sessions, and structured assessments',
			'Training companies that need staff workflows, not just content hosting',
			'Program leads who need real completion and revenue reporting',
		],
		problems: [
			{
				title: 'The template dictates your program',
				description:
					"Cohorts, prerequisites, live classes, and assessments get flattened into someone else's course structure.",
			},
			{
				title: 'Enrollment is a manual operation',
				description:
					'Payments, access provisioning, and cohort placement run on spreadsheets, follow-up emails, and memory.',
			},
			{
				title: 'Instructors work outside the platform',
				description:
					"Grading, feedback, and progress tracking happen in files and threads the LMS can't see or report on.",
			},
			{
				title: "You can't see the program",
				description:
					'Completion, engagement, and revenue questions require manual data assembly instead of a live view.',
			},
		],
		modules: [
			{
				title: 'Student portal',
				description:
					'A branded learner home: courses, progress, schedules, and certificates in one place.',
			},
			{
				title: 'Paid enrollment',
				description:
					'Checkout, account creation, and cohort access provisioned automatically via Stripe.',
			},
			{
				title: 'Course delivery',
				description:
					'Video lessons, live class scheduling, drip content, and prerequisites modeled on your program.',
			},
			{
				title: 'Assessments & certificates',
				description:
					'Quizzes, exams, instructor sign-offs, and completion certificates with verifiable records.',
			},
			{
				title: 'Instructor tools',
				description:
					"Grading queues, cohort rosters, and learner progress views scoped to each instructor's role.",
			},
			{
				title: 'Admin operations',
				description:
					'Enrollment management, role-based access, and program reporting for coordinators and leadership.',
			},
		],
		workflow: {
			title: 'Example: cohort launch',
			steps: [
				{
					label: 'Cohort configured',
					detail:
						'Admins set schedule, capacity, pricing, and content access in one place.',
				},
				{
					label: 'Students enroll',
					detail:
						'Checkout, account creation, and access provisioning happen automatically.',
				},
				{
					label: 'Program delivered',
					detail:
						'Lessons, live sessions, and assessments run inside the platform with progress tracked.',
				},
				{
					label: 'Completion reported',
					detail:
						'Certificates issue on completion and leadership sees cohort outcomes live.',
				},
			],
		},
		pricingNote:
			`Most custom LMS builds land in the Focused Platform range (${investmentRanges.focused}), depending on roles, payment model, and assessment complexity. A tightly scoped learner portal can start in the Starter Build range.`,
		auditNote:
			'Use the Platform Audit to map learner, instructor, and admin workflows before choosing what to build first.',
	},
	{
		slug: 'business-dashboards',
		title: 'Business Dashboards',
		shortTitle: 'Dashboards',
		href: '/solutions/business-dashboards',
		summary:
			'Decision surfaces that turn scattered operational data into a clear view of work, risk, and progress.',
		idealFor: [
			'Operations teams',
			'Leadership reporting',
			'Workflow visibility',
		],
		hero: {
			eyebrow: 'Business Dashboards',
			title: 'One live view of your operation, instead of asking around.',
			description:
				'Operations teams use Luxa dashboards to replace status meetings, spreadsheet reports, and chat-thread approvals with a system that shows work, risk, and progress in real time.',
		},
		audience: [
			'Operations leads coordinating work across spreadsheets and chat',
			'Leadership teams who get reporting late, manually, or not at all',
			'Businesses where approvals happen informally with no trail',
			"Teams juggling several SaaS tools that don't share a view",
		],
		problems: [
			{
				title: "Status lives in people's heads",
				description:
					'Knowing where anything stands means asking someone, and hoping their spreadsheet is current.',
			},
			{
				title: 'Reporting is a weekly project',
				description:
					'Leadership updates are assembled by hand from exports, and the numbers are stale on arrival.',
			},
			{
				title: 'Approvals leave no trail',
				description:
					'Sign-offs happen in chat and email, so accountability and history are unrecoverable.',
			},
			{
				title: "Tools don't share a picture",
				description:
					'CRM, billing, and project tools each hold a fragment, nobody sees the whole operation.',
			},
		],
		modules: [
			{
				title: 'Executive overview',
				description:
					'The metrics and statuses leadership actually needs, live, on one screen.',
			},
			{
				title: 'Workflow tracking',
				description:
					'Structured records for the work your team runs, with owners, states, and due dates.',
			},
			{
				title: 'Approval workflows',
				description:
					'Multi-step approvals with notifications, sign-off records, and full audit logs.',
			},
			{
				title: 'Role-based views',
				description:
					'Admins, managers, and staff each see the scope that matches their responsibility.',
			},
			{
				title: 'Reports & export',
				description:
					'Scheduled and on-demand reporting with CSV export, no manual assembly.',
			},
			{
				title: 'Audit logs',
				description:
					'Every meaningful action recorded, so accountability is built in rather than reconstructed.',
			},
		],
		workflow: {
			title: 'Example: approval flow',
			steps: [
				{
					label: 'Request submitted',
					detail:
						'Staff submit structured requests instead of messaging a manager.',
				},
				{
					label: 'Manager reviews',
					detail:
						'Queued approvals with full context, in one place, on any device.',
				},
				{
					label: 'Decision logged',
					detail:
						'Approval or rejection recorded with timestamp, actor, and reason.',
				},
				{
					label: 'Leadership sees it',
					detail: 'The executive overview reflects the change immediately.',
				},
			],
		},
		pricingNote:
			`A focused dashboard for one team typically starts in the Starter Build range (${investmentRanges.starter}). Multi-role systems with approvals, payments, and reporting usually land in the Focused Platform range.`,
		auditNote:
			'Use the Platform Audit to identify the decisions, sources, and workflows your dashboard should support first.',
	},
	{
		slug: 'internal-tools',
		title: 'Internal Tools',
		shortTitle: 'Internal Tools',
		href: '/solutions/internal-tools',
		summary:
			'Role-based tools that replace manual coordination and give teams one reliable place to run work.',
		idealFor: ['Admin workflows', 'Approvals', 'Process automation'],
		hero: {
			eyebrow: 'Internal Tools',
			title: 'Replace the spreadsheet that runs your business.',
			description:
				'Teams use Luxa internal tools to move critical processes out of spreadsheets, inboxes, and memory, into a system with roles, rules, and a reliable record of what happened.',
		},
		audience: [
			'Teams running core processes on shared spreadsheets',
			'Businesses where onboarding, scheduling, or intake is manual',
			'Managers who spend their week coordinating instead of deciding',
			'Companies that tried no-code tools and hit their ceiling',
		],
		problems: [
			{
				title: 'The process depends on people remembering',
				description:
					"Steps get skipped, handoffs get dropped, and quality depends on who's doing it that day.",
			},
			{
				title: 'Shared spreadsheets break silently',
				description:
					'Overwrites, stale copies, and permission chaos, with no history of who changed what.',
			},
			{
				title: 'Coordination eats management time',
				description:
					'Chasing updates and re-entering data across tools is a full-time job nobody was hired for.',
			},
			{
				title: 'No-code hit its ceiling',
				description:
					'The workflow logic, permissions, or scale you need no longer fits the tool you started with.',
			},
		],
		modules: [
			{
				title: 'Staff workflows',
				description:
					'Your process modeled as structured steps with owners, states, and automatic handoffs.',
			},
			{
				title: 'Internal portals',
				description:
					'One place for staff to find records, submit requests, and see what needs their attention.',
			},
			{
				title: 'Approvals & sign-offs',
				description:
					'Formal decision points with notifications and a permanent record.',
			},
			{
				title: 'Role-based permissions',
				description:
					'Every user sees and edits exactly what their role allows, nothing more.',
			},
			{
				title: 'Record management',
				description:
					'Customers, jobs, assets, or cases as structured data instead of spreadsheet rows.',
			},
			{
				title: 'Automation & notifications',
				description:
					'Reminders, escalations, and routine steps handled by the system, not by memory.',
			},
		],
		workflow: {
			title: 'Example: intake to completion',
			steps: [
				{
					label: 'Request captured',
					detail:
						'Intake lands as a structured record with everything required to act.',
				},
				{
					label: 'Work assigned',
					detail:
						'Routing rules put the task in front of the right role automatically.',
				},
				{
					label: 'Steps completed',
					detail: 'Each stage is tracked, with reminders when anything stalls.',
				},
				{
					label: 'Outcome recorded',
					detail:
						'Completion, history, and reporting update without extra admin work.',
				},
			],
		},
		pricingNote:
			`A single-workflow internal tool typically starts in the Starter Build range (${investmentRanges.starter}). Tools spanning multiple roles and processes usually land in the Focused Platform range.`,
		auditNote:
			'Use the Platform Audit to decide which manual process deserves a custom internal tool first.',
	},
	{
		slug: 'saas-portals',
		title: 'SaaS Portals',
		shortTitle: 'SaaS Portals',
		href: '/solutions/saas-portals',
		summary:
			'Customer, partner, and admin portal experiences for founders who need a platform surface that supports growth.',
		idealFor: ['Customer portals', 'Founder MVPs', 'Admin consoles'],
		hero: {
			eyebrow: 'SaaS Portals',
			title:
				'The platform surface your SaaS needs, engineered, not improvised.',
			description:
				'Founders use Luxa to build the customer portals, admin consoles, and MVP platforms their product depends on, with auth, billing, and permissions done properly from the start.',
		},
		audience: [
			'Founders taking a validated idea from prototype to real product',
			'SaaS teams whose customer or admin surface is holding back growth',
			'Businesses productizing an internal capability for customers',
			"Teams rebuilding a first version that wasn't engineered to scale",
		],
		problems: [
			{
				title: 'The prototype became production',
				description:
					'What proved the idea now carries real customers, without the auth, billing, or structure to support them.',
			},
			{
				title: "Customers can't self-serve",
				description:
					'Account changes, billing questions, and status checks all route through your inbox.',
			},
			{
				title: "There's no real admin surface",
				description:
					'Support and operations work happens in the database or ad-hoc scripts instead of a console.',
			},
			{
				title: 'Billing is held together manually',
				description:
					'Subscriptions, upgrades, and failed payments are handled by hand instead of by the platform.',
			},
		],
		modules: [
			{
				title: 'Authentication & accounts',
				description:
					'Secure sign-up, sessions, and account management built server-side from day one.',
			},
			{
				title: 'Subscription billing',
				description:
					'Stripe-powered plans, upgrades, trials, and dunning handled by the platform.',
			},
			{
				title: 'Customer dashboard',
				description:
					'The self-serve surface where customers see status, manage their account, and get value.',
			},
			{
				title: 'Admin console',
				description:
					'Internal tools for support, operations, and account management, no database spelunking.',
			},
			{
				title: 'Role & team management',
				description:
					'Organizations, seats, and permissions modeled for how your customers actually work.',
			},
			{
				title: 'API & integrations',
				description:
					'Connections to the tools your product depends on, built to be maintained.',
			},
		],
		workflow: {
			title: 'Example: customer lifecycle',
			steps: [
				{
					label: 'Customer signs up',
					detail:
						'Account, workspace, and trial provisioning happen automatically.',
				},
				{
					label: 'Subscription starts',
					detail:
						'Billing, plan limits, and access rules apply without manual setup.',
				},
				{
					label: 'Customer self-serves',
					detail:
						'Upgrades, team invites, and account changes happen in the portal.',
				},
				{
					label: 'You operate from the console',
					detail: 'Support and growth decisions run on live account data.',
				},
			],
		},
		pricingNote:
			`A focused portal MVP typically lands in the Focused Platform range (${investmentRanges.focused}). Larger multi-role platforms with integrations move into the Expanded Platform range.`,
		auditNote:
			'Use the Platform Audit to shape the customer, partner, or admin portal that supports your next SaaS milestone.',
	},
];
