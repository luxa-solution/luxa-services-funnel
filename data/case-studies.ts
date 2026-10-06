import type { CaseStudy } from '@/types/marketing';

export const caseStudies: CaseStudy[] = [
	{
		slug: 'luxa-growth-sales-workspace',
		title: 'Luxa Growth & Sales Workspace',
		href: '/case-studies/luxa-growth-sales-workspace',
		industry: 'Business Operations',
		projectType: 'Growth Operations CRM',
		summary:
			'Our own sales workspace brings enquiries, assigned leads, and follow-up history together, alongside website analytics.',
		outcomes: [
			'Website attention can be traced into qualified demand and concrete sales action',
			'Every opportunity has a visible owner, buying context, history, and next step',
			'Administrators gain operational oversight while sales executives keep a focused private queue',
		],
		context:
			'Luxa needed a practical bridge between its public funnel and the daily work required after a lead arrives. Website analytics, incoming enquiries, sales follow-up, team access, and product feedback all needed to support the same commercial process.',
		problem:
			'After an enquiry arrives, someone needs to take responsibility, understand the request, and follow up. Luxa needed a way to manage those steps alongside website analytics without mixing personal lead details into analytics data.',
		constraints: [
			'Administrators and sales executives needed distinct role-based views and data boundaries',
			'Analytics had to remain privacy-safe and separate from personally identifiable lead data',
			'The workspace needed to stay useful when one external signal source was temporarily unavailable',
			'Non-technical sales users needed clear guidance without leaving the lead workflow',
		],
		designed:
			'Luxa organized the workspace around seven connected operating areas: overview, leads, sales guidance, feedback, analytics, team access, and system readiness. Administrators see the whole demand and sales picture, while sales executives see only the opportunities and follow-up risks assigned to them.',
		built:
			'A CRM with separate admin and sales views, a searchable lead list, assignment and follow-up tools, opportunity history, team invitations, export controls, a sales guide, and product feedback.',
		modules: [
			'Growth operations overview',
			'Demand signal room',
			'Lead command center',
			'Sales executive workspace',
			'Team access and security',
			'Embedded sales guide',
			'Product feedback queue',
		],
		stack: [
			'Next.js',
			'TypeScript',
			'Tailwind CSS',
			'Supabase',
			'Umami Analytics',
		],
		meaning:
			'The workspace connects a new enquiry to an assigned person and a recorded next step. Sales staff can manage follow-up while administrators review activity across the team.',
		image: {
			src: '/images/luxa-dashboard (10).png',
			alt: 'Luxa growth operations cockpit connecting live website demand with conversion and lead activity',
		},
		snapshots: [
			{
				src: '/images/luxa-dashboard (6).png',
				alt: 'Luxa demand signal room with live activity, conversion, acquisition, and page-quality metrics',
				caption: 'Live demand, acquisition quality, and conversion intelligence',
			},
			{
				src: '/images/luxa-dashboard (5).png',
				alt: 'Luxa analytics view with an ordered intent funnel and session timing matrix',
				caption: 'Ordered conversion and attention timing',
			},
			{
				src: '/images/luxa-dashboard (9).png',
				alt: 'Luxa lead command center with pipeline statuses, search, filtering, and lead actions',
				caption: 'Lead ownership, qualification, and next-action control',
			},
			{
				src: '/images/luxa-dashboard (3).png',
				alt: 'Luxa team access administration with secure sales executive invitation controls',
				caption: 'Controlled team onboarding and access visibility',
			},
			{
				src: '/images/luxa-dashboard (8).png',
				alt: 'Luxa sales guide showing the daily operating rhythm for lead follow-up',
				caption: 'Sales standards embedded in the daily workspace',
			},
			{
				src: '/images/luxa-dashboard (7).png',
				alt: 'Luxa product feedback queue for feature requests and bug reports from the sales team',
				caption: 'A visible feedback loop from front-line work to product improvement',
			},
			{
				src: '/images/luxa-dashboard (1).png',
				alt: 'Luxa production readiness view for workspace access, CRM, analytics, and protected export',
				caption: 'Production controls and integration readiness',
			},
		],
	},
	{
		slug: 'restock-platform-admin-console',
		title: 'Restock Platform Admin Console',
		href: '/case-studies/restock-platform-admin-console',
		liveUrl: 'https://restock-admin-frontend.vercel.app/login',
		industry: 'SaaS Founders',
		projectType: 'Admin Console',
		summary:
			'Restock’s admin console brings user accounts, receipt processing, text-recognition checks, and system status into one workspace.',
		outcomes: [
			'Platform activity and operational exceptions became visible in one admin workspace',
			'Receipt processing can be reviewed by status, with failed OCR surfaced for follow-up',
			'User oversight, growth analytics, and infrastructure health now share one navigation model',
		],
		context:
			'Restock turns receipt scans into spending records. The team needed admin tools to review users, check text-recognition results, and monitor the service.',
		problem:
			'Reviewing users, processing issues, and system status meant consulting separate records and tools. An admin console could bring those checks into one place.',
		constraints: [
			'The console needed to separate internal administration from the customer product',
			'Operational status and failed OCR states had to remain easy to distinguish at a glance',
			'Dense user, receipt, and infrastructure data needed a consistent hierarchy across screens',
		],
		designed:
			'Luxa organized the console around five operator questions: what is happening, who is using the platform, how receipts are processing, which trends matter, and whether the system is healthy. A persistent navigation rail and shared status language keep those views connected.',
		built:
			'A protected admin console with a platform overview, searchable user management, receipt and OCR monitoring, usage analytics, spend tracking, and live API, database, memory, and server health views.',
		modules: [
			'Platform overview',
			'User management',
			'Receipt and OCR operations',
			'Growth and spend analytics',
			'System health monitoring',
			'Protected admin access',
		],
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
		meaning:
			'For SaaS products, the internal console is part of the platform foundation. Giving operators a purpose-built view of users, processing exceptions, and service health reduces the need to manage the product through disconnected technical tools.',
		image: {
			src: '/images/restock-admin-snapshot1.png',
			alt: 'Restock admin platform overview with user, receipt, spend, and OCR status panels',
		},
		snapshots: [
			{
				src: '/images/restock-admin-snapshot1.png',
				alt: 'Restock admin overview with platform activity and receipt processing summaries',
				caption: 'Platform overview and operational exceptions',
			},
			{
				src: '/images/restock-admin-snapshot2.png',
				alt: 'Restock admin user directory with search and account statuses',
				caption: 'Searchable user oversight and account status',
			},
			{
				src: '/images/restock-admin-snapshot3.png',
				alt: 'Restock admin receipt operations table with OCR processing filters',
				caption: 'Receipt review and OCR status monitoring',
			},
			{
				src: '/images/restock-admin-snapshot4.png',
				alt: 'Restock admin analytics with user, receipt, and spend trends',
				caption: 'Platform growth, usage, and spend analytics',
			},
			{
				src: '/images/restock-admin-snapshot5.png',
				alt: 'Restock admin system health view for the API, database, memory, and server',
				caption: 'Live infrastructure and service health',
			},
		],
	},
	{
		slug: 'lynkz-link-analytics-portal',
		title: 'Lynkz Link Analytics Portal',
		href: '/case-studies/lynkz-link-analytics-portal',
		liveUrl: 'https://lynkzhub.vercel.app/#analytics',
		industry: 'SaaS Founders',
		projectType: 'SaaS Portal',
		summary:
			'Lynkz brings short-link creation, saved links, and click reports into the same dashboard.',
		outcomes: [
			'The product moved from link creation alone to a more complete operator workspace',
			'Analytics became visible through dedicated overview, geography, device, and referrer views',
			'The interface provides screens the founder can use for demos and customer feedback',
		],
		context:
			'Lynkz needed an interface for creating and organising short links, then reviewing their click activity. The design focused on those tasks at the product’s MVP stage.',
		problem:
			'The experience needed to combine creation, management, and reporting in one product flow. If analytics lived too far away from link creation, the core loop would feel fragmented.',
		constraints: [
			'The dashboard needed to stay lightweight enough for an MVP-stage SaaS product',
			'Navigation had to make core actions easy to find from every screen',
			'Analytics screens needed clear structure without relying on inflated growth claims',
		],
		designed:
			'Luxa shaped the product around a sidebar-led SaaS workspace: quick link creation, recent links, activity summaries, and segmented analytics views for the data a customer would naturally inspect.',
		built:
			'A dark SaaS portal with link shortening, link lists, click activity cards, analytics tabs, export controls, and account-level navigation.',
		modules: [
			'Link creation',
			'Recent links',
			'Click activity',
			'Analytics overview',
			'Geography, device, and referrer views',
			'Account workspace',
		],
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
		meaning:
			'Putting link creation and reporting together gives users a direct route from making a link to checking how it is used.',
		image: {
			src: '/images/lynkz-snapshot2.png',
			alt: 'Lynkz analytics dashboard showing link performance views',
		},
		snapshots: [
			{
				src: '/images/lynkz-snapshot.png',
				alt: 'Lynkz dashboard with link shortening and click activity',
				caption: 'Dashboard and link creation workspace',
			},
			{
				src: '/images/lynkz-snapshot2.png',
				alt: 'Lynkz analytics page with geography distribution',
				caption: 'Analytics view with segmented reporting',
			},
		],
	},
	{
		slug: 'rawdah-school-management-system',
		title: 'Rawdah School Management System (SMS)',
		href: '/case-studies/rawdah-school-management-system',
		liveUrl: 'https://rawdahdash.vercel.app/teachers',
		industry: 'Education',
		projectType: 'School Management System (SMS)',
		summary:
			'Rawdah’s school dashboard brings teacher records, attendance, payroll views, and curriculum navigation together, with an AI copilot interface concept.',
		outcomes: [
			'Leadership can inspect school operations from one structured workspace',
			'Teacher records, workload, attendance, and payroll context sit together',
			'The AI copilot concept turns operational records into review-ready prompts and recommendations',
		],
		context:
			'Rawdatul Atfaal needed more than a public website. The school required an internal school management system that could represent academic, staff, parent, payroll, curriculum, and intelligence workflows.',
		problem:
			'School operations tend to scatter across registers, messaging, spreadsheets, and separate finance records. That makes it hard for leadership to understand patterns quickly or act with context.',
		constraints: [
			'The interface had to support school administrators rather than generic SaaS users',
			'Academic and operations modules needed to feel connected in one navigation model',
			'Sensitive areas like payroll and student performance needed a measured, high-trust presentation',
		],
		designed:
			'We grouped academic and administrative tasks in one navigation, with teacher tables, summary cards, and prompts tied to questions school staff need to answer.',
		built:
			'A school management interface with an overview, teacher management, staff and student navigation, attendance and payroll views, curriculum access, notifications, and an AI copilot panel.',
		modules: [
			'Institutional dashboard',
			'Teacher roster',
			'Staff and student records',
			'Attendance and payroll views',
			'Curriculum navigation',
			'AI copilot panel',
		],
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
		meaning:
			'The dashboard organises school records and tasks before deeper automation is added. Its AI copilot panel is an interface concept, rather than evidence of automated decisions.',
		image: {
			src: '/images/rawdah-snapshot2.png',
			alt: 'Rawdah school management system teacher dashboard with faculty roster and operational metrics',
		},
		snapshots: [
			{
				src: '/images/rawdah-snapshot.png',
				alt: 'Rawdah school management system institutional overview dashboard',
				caption: 'Institutional overview and intelligence center',
			},
			{
				src: '/images/rawdah-snapshot2.png',
				alt: 'Rawdah school management system teaching faculty dashboard',
				caption: 'Teacher roster, workload, and payroll context',
			},
			{
				src: '/images/rawdah-snapshot3.png',
				alt: 'Rawdah school management system AI copilot overlay for administrative insights',
				caption: 'AI copilot for payroll, curriculum, and student questions',
			},
		],
	},
	{
		slug: 'rawdah-conversion-publicity-landing-page',
		title: 'Rawdah Conversion & Publicity Landing Page',
		href: '/case-studies/rawdah-conversion-publicity-landing-page',
		liveUrl: 'https://www.rawdahkids.org/en/programmes/islamic',
		industry: 'Education',
		projectType: 'Landing Page',
		summary:
			'Rawdah’s public page introduces the school and its programmes, helping parents find information before asking about enrolment.',
		outcomes: [
			'Prospective families have a dedicated page to learn about the school',
			'The page gives Rawdah a stronger first impression for campaigns and shared links',
			'The layout creates a clearer bridge from parent interest to enrolment intent',
		],
		context:
			'Rawdatul Atfaal needed a public-facing landing page that could carry the school story, present its programme quality, and give prospective parents a confident next step.',
		problem:
			'Education publicity pages can become generic brochures. Rawdah needed a page that felt specific to the school, clear enough for parents to scan, and polished enough to support paid or organic campaign traffic.',
		constraints: [
			'The page had to remain part of the existing Rawdah public website',
			'The visual language needed to express the school identity without becoming ornamental',
			'The enrolment path had to remain visible from the first screen',
		],
		designed:
			'We used the school’s navy and gold palette, bilingual content, and straightforward navigation to help parents find programme information.',
		built:
			'A public landing page for Rawdah with campaign-ready hero messaging, programme navigation, enrolment CTA, dark premium visual system, and curriculum sections below the fold.',
		modules: [
			'Campaign hero',
			'Publicity messaging',
			'Programme navigation',
			'Enrolment CTA',
			'Curriculum sections',
			'Language and theme controls',
		],
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
		meaning:
			'The page brings programme information and enrolment options together so parents can understand the offer and choose a next step.',
		image: {
			src: '/images/rawdah-landing-snapshot.png',
			alt: 'Rawdah landing page for school publicity and enrolment conversion',
		},
		snapshots: [
			{
				src: '/images/rawdah-landing-snapshot.png',
				alt: 'Rawdah public landing page hero for prospective parents',
				caption: 'Publicity and conversion landing page for Rawdah',
			},
		],
	},
];
