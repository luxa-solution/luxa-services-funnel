import { caseStudies } from '@/data/case-studies';
import { getLocalizedCaseStudies } from '@/data/localized-marketing';
import type { WorkCategory } from '@/data/work-categories';

export type ProjectScreenshot = { src: string; alt: string; caption: string };
export type Project = {
	name: string;
	slug: string;
	status: 'Completed' | 'Ongoing' | 'In development';
	category: string;
	workCategory: WorkCategory;
	industry: string;
	summary: string;
	businessOutcome: string;
	screenshots: ProjectScreenshot[];
	url?: string;
	featured: boolean;
	hidden?: boolean;
};

const workspace = caseStudies.find(
	(p) => p.slug === 'luxa-growth-sales-workspace',
)!;
const projectInventory: Project[] = [
	{
		name: workspace.title,
		slug: workspace.slug,
		status: 'Completed',
		category: 'Internal Systems & Dashboards',
		workCategory: 'internal_systems',
		industry: workspace.industry,
		summary: workspace.summary,
		businessOutcome: workspace.meaning,
		screenshots: [
			{
				...workspace.image,
				src: '/images/projects/growth-workspace.webp',
				caption: 'Internal sales operations · lead ownership and follow-up',
			},
		],
		featured: true,
	},
	{
		name: 'Refil',
		slug: 'refil',
		status: 'Ongoing',
		category: 'Logistics / Startup Software',
		workCategory: 'logistics',
		industry: 'Logistics',
		featured: true,
		summary:
			'An LPG startup connecting customers with gas vendors. The current launch experience explains the ordering journey and introduces the customer and vendor app interfaces.',
		businessOutcome:
			'The product direction brings gas ordering and vendor coordination into a shared digital journey. Development is ongoing. The images show app previews from its launch experience.',
		url: 'https://refil-landing.vercel.app/',
		screenshots: [
			{
				src: '/images/projects/refil-customer.webp',
				alt: 'Refil launch page showing the customer gas ordering app preview',
				caption: 'Customer ordering journey · launch-page preview',
			},
			{
				src: '/images/projects/refil-vendor.webp',
				alt: 'Refil launch page introducing its gas vendor app and order management direction',
				caption: 'Vendor experience · launch-page preview',
			},
		],
	},
	{
		name: 'Rawdah Kids',
		slug: 'rawdah-kids',
		status: 'Completed',
		category: 'Education / Digital Platform',
		workCategory: 'education',
		industry: 'Education',
		featured: false,
		summary:
			'A digital education platform that presents the institution’s learning programmes and gives families a clear starting point for exploring its offering.',
		businessOutcome:
			'Programme information, educational content, and enrolment entry points are presented in one coherent public experience.',
		url: 'https://rawdahkids.org',
		screenshots: [
			{
				src: '/images/projects/rawdah-kids.webp',
				alt: 'Rawdah Kids Arabic education platform with programme and enrolment entry points',
				caption: 'Arabic education experience · programme discovery',
			},
			{
				src: '/images/projects/rawdah-programmes.webp',
				alt: 'Rawdah Kids educational articles and learning resources',
				caption: 'Educational content and learning resources',
			},
		],
	},
	{
		name: 'Bryt Kids',
		slug: 'bryt-kids',
		status: 'Completed',
		category: 'Education / Business Website',
		workCategory: 'education',
		industry: 'Education',
		featured: true,
		summary:
			'A website for a parenting and education brand, bringing its services, programmes, library, journal, and podcast together so families can find the right kind of support.',
		businessOutcome:
			'Parents can compare coaching, homeschool support, and children’s programmes, then contact the team by form or WhatsApp.',
		url: 'https://brytkids.vercel.app',
		screenshots: [
			{
				src: '/images/projects/bryt-kids.webp',
				alt: 'Bryt Kids services page explaining how the brand helps families, with links to support and programmes',
				caption: 'Parenting and education · service discovery',
			},
			{
				src: '/images/projects/bryt-kids-programs.webp',
				alt: 'Bryt Kids programmes page with separate paths for parents and children',
				caption: 'Programmes for parents and children',
			},
		],
	},
	{
		name: 'Teverse',
		slug: 'teverse',
		status: 'Completed',
		category: 'Cloud Services / Business Website',
		workCategory: 'web_platforms',
		industry: 'Technology services',
		featured: false,
		summary:
			'A website for a cloud services consultancy, organising its service offering so organisations can explore cloud, identity, and related technical support.',
		businessOutcome:
			'A structured public experience connects service discovery with consultation entry points, helping prospective clients understand which services are relevant to them.',
		url: 'https://teverse.com.au/',
		screenshots: [
			{
				src: '/images/projects/teverse.webp',
				alt: 'Teverse cloud services consultancy website with service navigation and consultation entry point',
				caption: 'Cloud consultancy · service discovery',
			},
			{
				src: '/images/projects/teverse-services.webp',
				alt: 'Teverse identity and access management consulting and AI service descriptions',
				caption: 'Service context · identity and access management',
			},
		],
	},
	{
		name: 'Al Muwahhid Concept',
		slug: 'al-muwahhid-concept',
		status: 'Completed',
		category: 'Business Website / Digital Platform',
		workCategory: 'web_platforms',
		industry: 'Creative services',
		featured: false,
		summary:
			'A business website that brings the studio’s design work, services, and contact entry points together, making its offering easier for prospective clients to evaluate.',
		businessOutcome:
			'Visitors can inspect selected design projects, understand the studio’s services, and find a route to contact the team.',
		url: 'https://www.almuwahhidconcept.com.ng/',
		screenshots: [
			{
				src: '/images/projects/al-muwahhid-concept.webp',
				alt: 'Al Muwahhid Concept business website presenting selected graphic design projects',
				caption: 'Design studio · selected project presentation',
			},
		],
	},
	{
		name: 'Markazul Bayaan',
		slug: 'markazul-bayaan',
		status: 'Completed',
		category: 'Education / Learning Platform',
		workCategory: 'education',
		industry: 'Education',
		featured: false,
		hidden: true,
		summary:
			'An education and learning platform built for Markazul Bayaan. Product screenshots are awaiting publication.',
		businessOutcome:
			'Included as completed education work. Detailed workflow context will be added when product evidence is available.',
		url: 'https://markazulbayaan.com.ng',
		screenshots: [],
	},
];

const existingProof: {
	slug: string;
	status: Project['status'];
	workCategory: WorkCategory;
	image: string;
	featured: boolean;
}[] = [
	{
		slug: 'rawdah-school-management-system',
		status: 'In development',
		workCategory: 'education',
		image: 'school-management',
		featured: true,
	},
	{
		slug: 'lynkz-link-analytics-portal',
		status: 'Completed',
		workCategory: 'saas',
		image: 'lynkz-analytics',
		featured: true,
	},
	{
		slug: 'restock-platform-admin-console',
		status: 'Completed',
		workCategory: 'internal_systems',
		image: 'restock-admin',
		featured: false,
	},
];
for (const proof of existingProof) {
	const study = caseStudies.find((item) => item.slug === proof.slug)!;
	projectInventory.push({
		name: study.title,
		slug: study.slug,
		status: proof.status,
		category: study.projectType,
		workCategory: proof.workCategory,
		industry: study.industry,
		summary: study.summary,
		businessOutcome: study.meaning,
		screenshots: [
			{
				...study.image,
				src: '/images/projects/' + proof.image + '.webp',
				caption: study.projectType + ' · actual product interface',
			},
		],
		featured: proof.featured,
	});
}

// Draft projects stay in the inventory until their product evidence is available.
export const projects = projectInventory.filter((project) => !project.hidden);

const arabicProjects: Record<
	string,
	Pick<Project, 'category' | 'industry' | 'summary' | 'businessOutcome'>
> = {
	refil: {
		category: 'الخدمات اللوجستية / برمجيات الشركات الناشئة',
		industry: 'الخدمات اللوجستية',
		summary:
			'شركة ناشئة لغاز الطهي تربط العملاء بالموردين. توضح تجربة الإطلاق الحالية رحلة الطلب وتعرض واجهات تطبيقَي العميل والمورد.',
		businessOutcome:
			'يربط توجه المنتج طلبات الغاز وتنسيق الموردين في رحلة رقمية مشتركة. التطوير مستمر، والصور تعرض معاينات التطبيق في صفحة الإطلاق.',
	},
	'rawdah-kids': {
		category: 'التعليم / منصة رقمية',
		industry: 'التعليم',
		summary:
			'منصة تعليمية رقمية تعرض برامج المؤسسة وتمنح الأسر نقطة بداية واضحة لاستكشاف الخيارات التعليمية.',
		businessOutcome:
			'تجمع معلومات البرامج والمحتوى التعليمي ونقاط بدء التسجيل في تجربة عامة مترابطة.',
	},
	'bryt-kids': {
		category: 'التعليم / موقع أعمال',
		industry: 'التعليم',
		summary:
			'موقع لعلامة متخصصة في التربية والتعليم، يجمع خدماتها وبرامجها ومكتبتها ومدونتها وبودكاستها لتصل الأسر إلى الدعم المناسب لها.',
		businessOutcome:
			'يمكن للأهل المقارنة بين الإرشاد التربوي ودعم التعليم المنزلي وبرامج الأطفال، ثم التواصل مع الفريق عبر النموذج أو واتساب.',
	},
	teverse: {
		category: 'الخدمات السحابية / موقع أعمال',
		industry: 'الخدمات التقنية',
		summary:
			'موقع لشركة استشارات سحابية ينظم الخدمات لتمكين المؤسسات من استكشاف الدعم السحابي وإدارة الهوية والخدمات التقنية المرتبطة.',
		businessOutcome:
			'تربط التجربة اكتشاف الخدمات بطلب الاستشارة وتساعد العملاء المحتملين على فهم الخدمات المناسبة لهم.',
	},
	'al-muwahhid-concept': {
		category: 'موقع أعمال / منصة رقمية',
		industry: 'الخدمات الإبداعية',
		summary:
			'موقع أعمال يجمع نماذج التصميم والخدمات وطرق التواصل لتسهيل تقييم الاستوديو من قبل العملاء المحتملين.',
		businessOutcome:
			'يمكن للزائر استعراض مشاريع التصميم وفهم خدمات الاستوديو والوصول إلى فريقه.',
	},
	'markazul-bayaan': {
		category: 'التعليم / منصة تعلم',
		industry: 'التعليم',
		summary:
			'منصة تعليم وتعلم بُنيت لمركز البيان. ستُضاف لقطات المنتج عند توفرها.',
		businessOutcome:
			'مشروع تعليمي مكتمل. ستُضاف تفاصيل إجراءات العمل عند توفر أدلة من واجهة المنتج.',
	},
	'luxa-growth-sales-workspace': {
		category: 'العمليات / نظام متابعة المبيعات',
		industry: 'عمليات الأعمال',
		summary:
			'نظام المبيعات الخاص بلوكسا يجمع الاستفسارات وتوزيع العملاء المحتملين وسجل المتابعة مع تحليلات الموقع.',
		businessOutcome:
			'يربط الاستفسار بمسؤول محدد وخطوة تالية مسجلة. يدير فريق المبيعات المتابعة بينما يراجع المسؤولون نشاط الفريق.',
	},
};
export function getProjects(locale: import('@/lib/locale').Locale): Project[] {
	const studies = getLocalizedCaseStudies(locale);
	return projects.map((project) =>
		locale === 'ar'
			? {
					...project,
					...(arabicProjects[project.slug] ??
						(() => {
							const study = studies.find((item) => item.slug === project.slug)!;
							return {
								name: study.title,
								category: study.projectType,
								industry: study.industry,
								summary: study.summary,
								businessOutcome: study.meaning,
							};
						})()),
					screenshots: project.screenshots.map((screenshot) => ({
						...screenshot,
						alt: 'واجهة ' + project.name,
						caption:
							project.slug === 'refil'
								? 'معاينة التطبيق في صفحة الإطلاق'
								: 'واجهة ' + project.name,
					})),
				}
			: project,
	);
}
