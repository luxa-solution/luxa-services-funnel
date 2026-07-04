import type { CaseStudy } from '@/types/marketing';

export const caseStudies: CaseStudy[] = [
	{
		slug: 'training-portal-foundation',
		title: 'Training Portal Foundation',
		href: '/case-studies/training-portal-foundation',
		industry: 'Healthcare Training',
		projectType: 'Custom LMS',
		summary:
			'A healthcare training team moved from scattered records and manual follow-up to a structured training portal with coordinator oversight.',
		outcomes: [
			'Training records became structured and verifiable',
			'Coordinators gained a single progress view instead of chasing spreadsheets',
			'The learner journey became consistent across programs',
		],
		context:
			'A healthcare training organization ran multiple programs across roles and locations. Delivery worked, but the operations around it — records, progress tracking, renewals — lived in spreadsheets and inboxes.',
		problem:
			"Completion evidence was fragile, coordinators spent their time chasing learners manually, and leadership had no dependable view of program status. Off-the-shelf LMS tools couldn't model role-specific requirements and renewal cycles.",
		constraints: [
			'Existing training content had to remain usable during the transition',
			'Coordinators needed oversight tools without a steep learning curve',
			'Records had to be structured enough to stand up to operational review',
		],
		designed:
			'Luxa mapped the training workflow end to end — requirement assignment, delivery, sign-off, renewal — and designed a portal model around learner, coordinator, and admin roles rather than a generic course structure.',
		built:
			'A structured training portal: role-based learner views, coordinator dashboards with progress and expiry flags, assessment sign-offs, and exportable training records.',
		modules: [
			'Learner portal',
			'Requirement & renewal tracking',
			'Coordinator dashboard',
			'Assessments & sign-offs',
			'Structured training records',
			'Role-based access',
		],
		stack: ['Next.js', 'TypeScript', 'Supabase/Postgres', 'Vercel'],
		meaning:
			"Training teams with role-specific requirements don't need a bigger LMS — they need a system modeled on their actual workflow. The audit-first approach surfaced that before any code was written.",
		image: {
			src: '/images/luxa-showcase2.png',
			alt: 'Learning platform interface designed and built by Luxa',
		},
	},
	{
		slug: 'operations-dashboard-system',
		title: 'Operations Dashboard System',
		href: '/case-studies/operations-dashboard-system',
		industry: 'Business Operations',
		projectType: 'Business Dashboard',
		summary:
			'An operations team replaced fragmented status updates and manual reporting with a shared dashboard and approval workflow system.',
		outcomes: [
			'Work status became visible in one shared view',
			'Approvals moved from chat threads to a logged workflow',
			'Leadership reviews started from live data instead of manual reports',
		],
		context:
			'A growing operations team coordinated customers, staff, and payments across spreadsheets, chat, and multiple SaaS tools. Every status question required asking someone.',
		problem:
			'There was no shared view of operations. Approvals happened informally with no trail, and weekly leadership reporting consumed hours of manual assembly — with numbers that were stale on arrival.',
		constraints: [
			"The team couldn't pause operations to migrate",
			'Existing tools handling payments had to stay in place initially',
			'Non-technical staff needed to adopt the system quickly',
		],
		designed:
			'Luxa blueprinted the operation as a system: which records mattered, which roles touched them, where approvals occurred, and what leadership actually needed to see weekly.',
		built:
			'An operations dashboard with customer and staff management, structured approval workflows with audit logging, role-scoped views, and live reporting with CSV export.',
		modules: [
			'Executive overview',
			'Customer & staff records',
			'Approval workflows',
			'Audit logs',
			'Role-based permissions',
			'Reports & CSV export',
		],
		stack: ['Next.js', 'TypeScript', 'Supabase/Postgres', 'Stripe', 'Vercel'],
		meaning:
			"Most operations teams don't need more SaaS subscriptions — they need one system shaped around their own workflow. Visibility and accountability were design decisions, not features bolted on later.",
		image: {
			src: '/images/luxa-showcase1.png',
			alt: 'Operations admin dashboard designed and built by Luxa',
		},
	},
	{
		slug: 'founder-portal-mvp',
		title: 'Founder Portal MVP',
		href: '/case-studies/founder-portal-mvp',
		industry: 'SaaS Founders',
		projectType: 'SaaS Portal',
		summary:
			'A SaaS founder replaced a prototype held together with manual workarounds with a portal foundation built to support real customers.',
		outcomes: [
			'The product gained a credible customer-facing platform surface',
			'Account and billing operations stopped requiring manual intervention',
			'The founder gained a clear expansion path from MVP to platform',
		],
		context:
			'A founder had validated demand with an early prototype, but onboarding, billing, and support all required manual work behind the scenes. Larger prospects expected a real platform.',
		problem:
			"The MVP's shortcuts — improvised auth, manual plan management, no admin tooling — were blocking growth. Every new customer increased operational load instead of revenue leverage.",
		constraints: [
			'Existing customers had to keep working through the transition',
			'Budget favored a focused foundation over a full rebuild',
			"The platform had to leave room for features the founder hadn't scoped yet",
		],
		designed:
			'Luxa scoped the smallest credible platform: server-side auth with organizations, Stripe-backed billing states, a focused customer dashboard, and an admin console for support operations.',
		built:
			'A portal MVP with authentication and team accounts, subscription billing, a customer dashboard around the core workflow, and internal admin tooling — structured so new modules extend the system instead of forking it.',
		modules: [
			'Auth & organizations',
			'Stripe subscription billing',
			'Customer dashboard',
			'Admin console',
			'Usage visibility',
			'Scalable data model',
		],
		stack: ['Next.js', 'TypeScript', 'Supabase/Postgres', 'Stripe', 'Vercel'],
		meaning:
			'The jump from MVP to platform is a scoping problem before it is an engineering problem. A blueprint-first build let the founder invest in foundations once, not repeatedly.',
		image: {
			src: '/images/luxa-showcase3.png',
			alt: 'Customer-facing product site designed and built by Luxa',
		},
	},
];
