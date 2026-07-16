import type { Industry } from '@/types/marketing';

export const industries: Industry[] = [
	{
		slug: 'education',
		title: 'Luxa for Education',
		href: '/industries/education',
		summary:
			"Custom learning and admin platforms for education businesses whose delivery model doesn't fit off-the-shelf tools.",
		commonNeeds: ['Learner portals', 'Cohort management', 'Admin workflows'],
		hero: {
			eyebrow: 'Luxa for Education',
			title: 'Learning platforms built around how you actually teach.',
			description:
				'Course businesses, academies, and education teams use Luxa to replace template LMS tools and spreadsheet operations with a platform shaped around their programs, learners, and staff.',
		},
		pains: [
			{
				title: 'Template tools flatten your program',
				description:
					"Your delivery model, cohorts, live classes, assessments, gets forced into someone else's structure.",
			},
			{
				title: 'Enrollment operations are manual',
				description:
					'Payments, access, and cohort placement involve spreadsheets, email threads, and follow-up work.',
			},
			{
				title: 'Staff work outside the system',
				description:
					"Instructors and coordinators track progress and grades in files the platform can't see.",
			},
			{
				title: 'Leadership lacks program visibility',
				description:
					'Completion, engagement, and revenue reporting requires manual assembly every time.',
			},
		],
		solutionSlugs: ['custom-lms', 'business-dashboards'],
		modules: [
			'Student portal & course catalog',
			'Paid enrollment & cohort access',
			'Video lessons & live classes',
			'Quizzes, exams & certificates',
			'Instructor dashboard',
			'Admin reporting & role-based access',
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
						'Lessons, live sessions, and assessments run inside the platform.',
				},
				{
					label: 'Results reported',
					detail:
						'Completion and revenue reporting update without manual work.',
				},
			],
		},
		caseStudySlug: 'training-portal-foundation',
		auditNote:
			'Use the Platform Audit to map learner, instructor, and admin workflows before choosing what to build.',
	},
	{
		slug: 'healthcare-training',
		title: 'Luxa for Healthcare Training',
		href: '/industries/healthcare-training',
		summary:
			'Structured training platforms that give healthcare training teams reliable delivery, progress visibility, and operational rigor.',
		commonNeeds: [
			'Training delivery',
			'Progress visibility',
			'Coordinator tools',
		],
		hero: {
			eyebrow: 'Luxa for Healthcare Training',
			title: 'Training delivery with the rigor your programs demand.',
			description:
				'Healthcare training teams use Luxa to run structured programs with clear progress tracking, coordinator oversight, and records that hold up to operational scrutiny.',
		},
		pains: [
			{
				title: 'Training records are fragile',
				description:
					'Completion evidence lives in spreadsheets and inboxes, hard to verify, easy to lose.',
			},
			{
				title: 'Coordinators drown in follow-up',
				description:
					"Chasing incomplete modules and expiring requirements by hand doesn't scale.",
			},
			{
				title: "Progress is invisible until it's a problem",
				description:
					'Nobody sees who is behind until a deadline or review makes it urgent.',
			},
			{
				title: 'Generic LMS tools miss the workflow',
				description:
					"Renewal cycles, role-specific requirements, and sign-offs don't fit consumer course tools.",
			},
		],
		solutionSlugs: ['custom-lms', 'internal-tools'],
		modules: [
			'Structured training delivery',
			'Progress & completion tracking',
			'Coordinator dashboard',
			'Requirement & renewal tracking',
			'Assessments & sign-offs',
			'Audit-ready training records',
		],
		workflow: {
			title: 'Example: requirement tracking',
			steps: [
				{
					label: 'Requirements assigned',
					detail:
						'Each role receives the right modules with deadlines and renewal cycles.',
				},
				{
					label: 'Training completed',
					detail:
						'Learners work through content, assessments, and sign-offs in the platform.',
				},
				{
					label: 'Coordinators monitor',
					detail:
						'Dashboards flag who is behind, what expires soon, and where to intervene.',
				},
				{
					label: 'Records maintained',
					detail:
						'Completion history stays structured, exportable, and verifiable.',
				},
			],
		},
		caseStudySlug: 'training-portal-foundation',
		auditNote:
			'Use the Platform Audit to map training requirements, coordinator workflows, and reporting needs before building.',
	},
	{
		slug: 'business-operations',
		title: 'Luxa for Business Operations',
		href: '/industries/business-operations',
		summary:
			'Dashboards and internal systems for operations teams replacing scattered spreadsheets and manual coordination.',
		commonNeeds: ['Workflow dashboards', 'Internal tools', 'Process clarity'],
		hero: {
			eyebrow: 'Luxa for Business Operations',
			title: 'Operational visibility instead of operational guesswork.',
			description:
				'Operations teams use Luxa to replace spreadsheet coordination with dashboards, approval workflows, and internal tools that show the real state of the business.',
		},
		pains: [
			{
				title: 'Operations run on spreadsheets',
				description:
					'The real system of record is a set of files only a few people know how to maintain.',
			},
			{
				title: 'Nobody sees the whole operation',
				description:
					'Customers, staff, payments, and work status live in separate tools with no shared view.',
			},
			{
				title: 'Approvals have no trail',
				description:
					'Decisions happen in chat and email with no consistent record or accountability.',
			},
			{
				title: 'Reporting eats the calendar',
				description:
					'Leadership reporting means hours of manual assembly, every week, every month.',
			},
		],
		solutionSlugs: ['business-dashboards', 'internal-tools'],
		modules: [
			'Executive overview dashboard',
			'Customer & staff management',
			'Approval workflows & audit logs',
			'Payments & payout tracking',
			'Scheduled reports & CSV export',
			'Role-based permissions',
		],
		workflow: {
			title: 'Example: weekly operations review',
			steps: [
				{
					label: 'Work tracked in-system',
					detail:
						'Staff update status inside structured workflows, not side channels.',
				},
				{
					label: 'Exceptions surface',
					detail:
						'Blocked items and pending approvals appear on the dashboard automatically.',
				},
				{
					label: 'Leadership reviews live data',
					detail:
						'The review meeting starts from a real-time view, not a stale export.',
				},
				{
					label: 'Decisions logged',
					detail:
						'Actions taken in the review are recorded with owners and deadlines.',
				},
			],
		},
		caseStudySlug: 'operations-dashboard-system',
		auditNote:
			'Use the Platform Audit to identify which workflow, dashboard, or internal tool removes the most manual work first.',
	},
	{
		slug: 'saas-founders',
		title: 'Luxa for SaaS Founders',
		href: '/industries/saas-founders',
		summary:
			'Portal and platform builds for founders who need a credible product surface, from validated MVP to scalable platform.',
		commonNeeds: ['Customer portals', 'MVP workflows', 'Admin experiences'],
		hero: {
			eyebrow: 'Luxa for SaaS Founders',
			title: 'A product platform, not a prototype with a payment link.',
			description:
				'SaaS founders use Luxa to build the platform layer their product needs: auth, billing, customer dashboards, and admin consoles engineered to survive growth.',
		},
		pains: [
			{
				title: 'The MVP hit its ceiling',
				description:
					'What validated the idea now blocks onboarding, support, and larger deals.',
			},
			{
				title: 'No admin tooling',
				description:
					'Your team manages accounts through database queries and manual Stripe edits.',
			},
			{
				title: "Billing doesn't scale",
				description:
					'Plan changes, invoicing, and dunning involve manual steps that break as customers grow.',
			},
			{
				title: 'Engineering time goes to plumbing',
				description:
					'Auth, permissions, and billing rework keep displacing actual product work.',
			},
		],
		solutionSlugs: ['saas-portals', 'business-dashboards'],
		modules: [
			'Server-side auth & organizations',
			'Stripe billing & plan management',
			'Customer dashboard',
			'Admin console & support tooling',
			'API integrations',
			'Usage & account health analytics',
		],
		workflow: {
			title: 'Example: platform rebuild',
			steps: [
				{
					label: 'Audit the MVP',
					detail: 'We map what to keep, what to rebuild, and what to retire.',
				},
				{
					label: 'Blueprint the platform',
					detail:
						'Data model, roles, billing states, and boundaries defined before code.',
				},
				{
					label: 'Ship in milestones',
					detail:
						'Auth, billing, and core workflows delivered as reviewable increments.',
				},
				{
					label: 'Grow on the foundation',
					detail: 'New features land on a structure built to support them.',
				},
			],
		},
		caseStudySlug: 'restock-platform-admin-console',
		auditNote:
			'Use the Platform Audit to separate what your MVP proved from what your platform now requires.',
	},
];
