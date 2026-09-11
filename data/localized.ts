import type { Locale } from '@/lib/locale';
import type { FooterGroup, NavItem } from '@/types/marketing';
import { investmentRanges } from '@/data/business';

export const localizedSite = {
	en: {
		primaryCTA: { label: 'Book a Platform Audit', href: '/book-call' },
		secondaryCTA: { label: 'View Case Studies', href: '/case-studies' },
		footerDescription:
			'Custom software for managing records, following up on work, and helping your team serve customers and learners.',
		scheduleCall: 'Schedule a call',
		copyrightSuffix: 'All rights reserved.',
		footerTagline:
			'Custom dashboards, LMS platforms, internal tools, and SaaS portals.',
	},
	ar: {
		primaryCTA: { label: 'احجز تدقيق المنصة', href: '/book-call' },
		secondaryCTA: { label: 'شاهد دراسات الحالة', href: '/case-studies' },
		footerDescription:
			'برمجيات مخصصة لتنظيم السجلات ومتابعة العمل ومساعدة فريقك على خدمة العملاء والمتعلمين.',
		scheduleCall: 'حدّد موعد مكالمة',
		copyrightSuffix: 'جميع الحقوق محفوظة.',
		footerTagline: 'لوحات بيانات ومنصات تعلم وأدوات داخلية وبوابات SaaS مخصصة.',
	},
} satisfies Record<
	Locale,
	{
		primaryCTA: { label: string; href: string };
		secondaryCTA: { label: string; href: string };
		footerDescription: string;
		scheduleCall: string;
		copyrightSuffix: string;
		footerTagline: string;
	}
>;

export const localizedNavigation = {
	en: {
		main: [
			{
				label: 'Solutions',
				href: '/solutions/custom-lms',
				items: [
					{
						label: 'Custom LMS Platforms',
						href: '/solutions/custom-lms',
						description: 'Course delivery, enrollment, and learner operations',
					},
					{
						label: 'Business Dashboards',
						href: '/solutions/business-dashboards',
						description: 'Operational visibility for teams and leadership',
					},
					{
						label: 'Internal Tools',
						href: '/solutions/internal-tools',
						description: 'Replace spreadsheets and manual coordination',
					},
					{
						label: 'SaaS Portals',
						href: '/solutions/saas-portals',
						description: 'Customer and admin surfaces for product teams',
					},
				],
			},
			{
				label: 'Industries',
				href: '/industries/education',
				items: [
					{
						label: 'Education',
						href: '/industries/education',
						description: 'Luxa for Education',
					},
					{
						label: 'Healthcare Training',
						href: '/industries/healthcare-training',
						description: 'Luxa for Healthcare Training',
					},
					{
						label: 'Business Operations',
						href: '/industries/business-operations',
						description: 'Luxa for Business Operations',
					},
					{
						label: 'SaaS Founders',
						href: '/industries/saas-founders',
						description: 'Luxa for SaaS Founders',
					},
				],
			},
			{ label: 'Work', href: '/case-studies' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'About', href: '/about' },
		],
		footerGroups: [
			{
				label: 'Solutions',
				items: [
					{ label: 'Custom LMS Platforms', href: '/solutions/custom-lms' },
					{
						label: 'Business Dashboards',
						href: '/solutions/business-dashboards',
					},
					{ label: 'Internal Tools', href: '/solutions/internal-tools' },
					{ label: 'SaaS Portals', href: '/solutions/saas-portals' },
				],
			},
			{
				label: 'Industries',
				items: [
					{ label: 'Education', href: '/industries/education' },
					{
						label: 'Healthcare Training',
						href: '/industries/healthcare-training',
					},
					{
						label: 'Business Operations',
						href: '/industries/business-operations',
					},
					{ label: 'SaaS Founders', href: '/industries/saas-founders' },
				],
			},
			{
				label: 'Company',
				items: [
					{ label: 'About', href: '/about' },
					{ label: 'Case Studies', href: '/case-studies' },
					{ label: 'Pricing', href: '/pricing' },
					{ label: 'Book a Call', href: '/book-call' },
				],
			},
		],
	},
	ar: {
		main: [
			{
				label: 'الحلول',
				href: '/solutions/custom-lms',
				items: [
					{
						label: 'منصات تعلم مخصصة',
						href: '/solutions/custom-lms',
						description: 'إدارة الدروس والتسجيل وتشغيل المتعلمين',
					},
					{
						label: 'لوحات بيانات الأعمال',
						href: '/solutions/business-dashboards',
						description: 'رؤية تشغيلية للفرق والقيادة',
					},
					{
						label: 'أدوات داخلية',
						href: '/solutions/internal-tools',
						description: 'استبدال الجداول والتنسيق اليدوي',
					},
					{
						label: 'بوابات SaaS',
						href: '/solutions/saas-portals',
						description: 'واجهات العملاء والإدارة لفرق المنتجات',
					},
				],
			},
			{
				label: 'القطاعات',
				href: '/industries/education',
				items: [
					{
						label: 'التعليم',
						href: '/industries/education',
						description: 'Luxa لقطاع التعليم',
					},
					{
						label: 'تدريب الرعاية الصحية',
						href: '/industries/healthcare-training',
						description: 'Luxa لتدريب الرعاية الصحية',
					},
					{
						label: 'عمليات الأعمال',
						href: '/industries/business-operations',
						description: 'Luxa لعمليات الأعمال',
					},
					{
						label: 'مؤسسو SaaS',
						href: '/industries/saas-founders',
						description: 'Luxa لمؤسسي SaaS',
					},
				],
			},
			{ label: 'الأعمال', href: '/case-studies' },
			{ label: 'التسعير', href: '/pricing' },
			{ label: 'من نحن', href: '/about' },
		],
		footerGroups: [
			{
				label: 'الحلول',
				items: [
					{ label: 'منصات تعلم مخصصة', href: '/solutions/custom-lms' },
					{
						label: 'لوحات بيانات الأعمال',
						href: '/solutions/business-dashboards',
					},
					{ label: 'أدوات داخلية', href: '/solutions/internal-tools' },
					{ label: 'بوابات SaaS', href: '/solutions/saas-portals' },
				],
			},
			{
				label: 'القطاعات',
				items: [
					{ label: 'التعليم', href: '/industries/education' },
					{
						label: 'تدريب الرعاية الصحية',
						href: '/industries/healthcare-training',
					},
					{
						label: 'عمليات الأعمال',
						href: '/industries/business-operations',
					},
					{ label: 'مؤسسو SaaS', href: '/industries/saas-founders' },
				],
			},
			{
				label: 'الشركة',
				items: [
					{ label: 'من نحن', href: '/about' },
					{ label: 'أعمال مختارة', href: '/case-studies' },
					{ label: 'التسعير', href: '/pricing' },
					{ label: 'احجز مكالمة', href: '/book-call' },
				],
			},
		],
	},
} satisfies Record<Locale, { main: NavItem[]; footerGroups: FooterGroup[] }>;

export const homeCopy = {
	en: {
		hero: {
			eyebrow: 'Dashboards, school systems, internal tools, and SaaS portals',
			titleStart: 'Custom software for',
			titleAccent: 'the way',
			titleEnd: ' your business works.',
			description:
				'Luxa designs and builds dashboards, school and learning systems, internal tools, and SaaS portals, from first interface to production-ready platform.',
		},
		selectedWork: {
			eyebrow: 'Case studies',
			title: 'Proof you can inspect.',
			description:
				'Real, inspectable systems: the operating problem, what Luxa built, and how the work now runs.',
		},
		builds: {
			eyebrow: 'What Luxa builds',
			title: 'Four platform types. One systems-first approach.',
			description:
				'Every build starts from your workflow, roles, and data, not from a template.',
		},
		verticals: {
			eyebrow: "Who it's for",
			title: 'One Luxa. Built for your vertical.',
			description:
				'The same disciplined platform approach, applied to the workflows that define your industry.',
		},
		process: {
			eyebrow: 'How we work',
			title: 'A controlled process, from audit to launch.',
			description:
				'Diagnosis before development. Each phase produces a deliverable you can evaluate before the next begins.',
		},
		investment: {
			eyebrow: 'Investment guidance',
			title: 'Ranges, not packages.',
			description:
				'Custom platforms depend on scope. The Platform Audit turns these ranges into a concrete number for your build.',
			starter: 'Starter Build',
			focused: 'Focused Platform',
			expanded: 'Expanded Platform',
			from: 'from',
			cta: 'See what shapes the range',
		},
	},
	ar: {
		hero: {
			eyebrow: 'لوحات بيانات وأنظمة مدرسية وأدوات داخلية وبوابات SaaS',
			titleStart: 'برمجيات مخصصة',
			titleAccent: 'لطريقة',
			titleEnd: ' عمل شركتك.',
			description:
				'تصمم Luxa وتبني لوحات البيانات والأنظمة المدرسية ومنصات التعلم والأدوات الداخلية وبوابات SaaS، من الواجهة الأولى إلى منصة جاهزة للعمل.',
		},
		selectedWork: {
			eyebrow: 'أعمال مختارة',
			title: 'دليل يمكنك فحصه.',
			description:
				'أنظمة حقيقية قابلة للفحص: المشكلة التشغيلية وما بنته Luxa وكيف يعمل النظام الآن.',
		},
		builds: {
			eyebrow: 'ما الذي تبنيه Luxa',
			title: 'أربعة أنواع منصات. نهج واحد يبدأ من النظام.',
			description:
				'كل بناء يبدأ من سير عملك وأدوارك وبياناتك، لا من قالب جاهز.',
		},
		verticals: {
			eyebrow: 'لمن هذا',
			title: 'علامة Luxa واحدة. مبنية لقطاعك.',
			description:
				'نفس الانضباط في بناء المنصات، مطبق على سير العمل الذي يحدد قطاعك.',
		},
		process: {
			eyebrow: 'كيف نعمل',
			title: 'عملية مضبوطة من التدقيق إلى الإطلاق.',
			description:
				'تشخيص قبل التطوير. كل مرحلة تنتج مخرجا واضحا يمكنك تقييمه قبل الانتقال لما بعدها.',
		},
		investment: {
			eyebrow: 'إرشاد الاستثمار',
			title: 'نطاقات تقديرية، لا باقات ثابتة.',
			description:
				'تعتمد المنصات المخصصة على النطاق. تدقيق المنصة يحول هذه النطاقات إلى رقم واضح لبنائك.',
			starter: 'بناء أولي',
			focused: 'منصة مركزة',
			expanded: 'منصة موسعة',
			from: 'من',
			cta: 'ما الذي يؤثر في النطاق',
		},
	},
} satisfies Record<Locale, Record<string, Record<string, string>>>;

export const heroFormCopy = {
	en: {
		taglinePrefix: 'Diagnose first.',
		taglineAccent: 'Build the right system',
		taglineSuffix: 'second.',
		scheduleCall: 'Schedule a Call',
		emailLuxa: 'Email Luxa',
		emailLuxaWithAddress: 'Email Luxa:',
		privateBuild: 'private build',
		formTitle: 'Tell us what you want to build',
		formDescription:
			'Start with five fields. We carry them into your Platform Audit.',
		nameLabel: 'Your name',
		namePlaceholder: 'Alex Rivera',
		emailLabel: 'Work email',
		emailPlaceholder: 'alex@company.com',
		companyLabel: 'Company or project',
		companyPlaceholder: 'Acme Corp',
		industryLabel: 'Which industry best describes your organization?',
		industryPlaceholder: 'Select your industry',
		needLabel: 'What do you need?',
		needPlaceholder: 'Select your system',
		submit: 'Continue My Platform Audit',
		submitting: 'Opening your audit...',
		errorRequired:
			'Please complete all fields so we know what you want to build.',
		errorEmail: 'Enter a complete email address, including @ and a domain.',
		errorSubmit:
			"We couldn't carry your answers into the audit. Your details are still here—please try again.",
		options: [
			{ value: 'LMS', label: 'Custom LMS / learning platform' },
			{ value: 'Dashboard', label: 'Operations / Business Dashboard' },
			{ value: 'Internal Tool', label: 'Internal Tool / Workflow System' },
			{ value: 'SaaS Portal', label: 'SaaS Portal / web platform' },
			{ value: 'Rebuild', label: 'Rebuilding an existing system' },
		],
	},
	ar: {
		taglinePrefix: 'شخّص أولا.',
		taglineAccent: 'ابن النظام الصحيح',
		taglineSuffix: 'بعد ذلك.',
		scheduleCall: 'حدّد موعد مكالمة',
		emailLuxa: 'راسل Luxa',
		emailLuxaWithAddress: 'راسل Luxa:',
		privateBuild: 'بناء خاص',
		formTitle: 'أخبرنا بما تريد بناءه',
		formDescription: 'ابدأ بخمسة حقول. سننقلها معك إلى تدقيق المنصة.',
		nameLabel: 'اسمك',
		namePlaceholder: 'أحمد منصور',
		emailLabel: 'بريد العمل',
		emailPlaceholder: 'ahmed@company.com',
		companyLabel: 'الشركة أو المشروع',
		companyPlaceholder: 'Acme Corp',
		industryLabel: 'ما القطاع الذي يصف مؤسستك بشكل أفضل؟',
		industryPlaceholder: 'اختر قطاعك',
		needLabel: 'ما الذي تحتاجه؟',
		needPlaceholder: 'اختر نوع النظام',
		submit: 'تابع تدقيق المنصة',
		submitting: 'جارٍ فتح التدقيق...',
		errorRequired: 'أكمل جميع الحقول حتى نعرف ما الذي تريد بناءه.',
		errorEmail: 'تحقق من بريدك الإلكتروني. يبدو أنه غير مكتمل.',
		errorSubmit: 'تعذر نقل إجاباتك إلى التدقيق. ما زالت بياناتك هنا، يرجى المحاولة مرة أخرى.',
		options: [
			{ value: 'LMS', label: 'منصة تعلم مخصصة' },
			{ value: 'Dashboard', label: 'لوحة بيانات تشغيلية / أعمال' },
			{ value: 'Internal Tool', label: 'أداة داخلية / نظام سير عمل' },
			{ value: 'SaaS Portal', label: 'بوابة SaaS / منصة ويب' },
			{ value: 'Rebuild', label: 'إعادة بناء نظام قائم' },
		],
	},
} satisfies Record<
	Locale,
	{
		taglinePrefix: string;
		taglineAccent: string;
		taglineSuffix: string;
		scheduleCall: string;
		emailLuxa: string;
		emailLuxaWithAddress: string;
		privateBuild: string;
		formTitle: string;
		formDescription: string;
		nameLabel: string;
		namePlaceholder: string;
		emailLabel: string;
		emailPlaceholder: string;
		companyLabel: string;
		companyPlaceholder: string;
		industryLabel: string;
		industryPlaceholder: string;
		needLabel: string;
		needPlaceholder: string;
		submit: string;
		submitting: string;
		errorRequired: string;
		errorEmail: string;
		errorSubmit: string;
		options: { value: string; label: string }[];
	}
>;

export const marketingCopy = {
	en: {
		labels: {
			scheduleCall: 'Schedule a call',
			problem: 'Problem',
			built: 'Built',
			inspectableSnapshot: 'Project screenshot',
			viewBuildDetails: 'View build details',
			openLiveProject: 'Open live project',
			deliverable: 'Deliverable',
			investmentGuidance: 'Investment guidance',
		},
		booking: {
			title: 'Not sure what your system needs yet?',
			description:
				"Tell us what you want to build and we'll help map the right next step: a fresh platform, a rebuild, or a deeper Platform Audit before any code is written.",
		},
		solutionPage: {
			audienceEyebrow: 'Who this is for',
			audienceTitle: 'Built for teams like yours.',
			problemsEyebrow: 'Problems it solves',
			problemsTitle: 'Does any of this sound familiar?',
			modulesEyebrow: 'Core modules',
			modulesTitle: 'What we can include.',
			modulesDescription:
				'We choose the features with you after understanding the task. These are possible parts of the build.',
			practiceEyebrow: 'In practice',
			practiceTitle: 'How the system runs day to day.',
			processEyebrow: 'How we work',
			processTitle: 'How we plan, build, and review the work.',
		},
		industryPage: {
			patternEyebrow: 'Everyday challenges',
			patternTitle: 'Where time gets lost.',
			solutionsEyebrow: 'Relevant Luxa solutions',
			solutionsTitle: 'What we typically build here.',
			modulesEyebrow: 'Common modules',
			modulesTitle: 'Tasks the system can bring together.',
			operatingEyebrow: 'In practice',
			operatingTitle: 'Follow a task through the system.',
			operatingDescription:
				'A business operations build should make work visible, approvals traceable, and reporting less dependent on manual assembly.',
			relatedEyebrow: 'Related work',
			relatedTitle: 'Take a look at a related project.',
		},
	},
	ar: {
		labels: {
			scheduleCall: 'حدّد موعد مكالمة',
			problem: 'المشكلة',
			built: 'ما تم بناؤه',
			inspectableSnapshot: 'صورة من المشروع',
			viewBuildDetails: 'عرض تفاصيل البناء',
			openLiveProject: 'فتح المشروع المباشر',
			deliverable: 'المخرج',
			investmentGuidance: 'إرشاد الاستثمار',
		},
		booking: {
			title: 'لست متأكدا مما يحتاجه نظامك؟',
			description:
				'أخبرنا بما تريد بناءه وسنساعدك في تحديد الخطوة الصحيحة: منصة جديدة، إعادة بناء، أو تدقيق منصة أعمق قبل كتابة أي كود.',
		},
		solutionPage: {
			audienceEyebrow: 'لمن هذا',
			audienceTitle: 'مصمم لفرق مثل فريقك.',
			problemsEyebrow: 'المشكلات التي يحلها',
			problemsTitle: 'هل تواجه شيئاً من هذا؟',
			modulesEyebrow: 'الوحدات الأساسية',
			modulesTitle: 'ما يمكن أن يشمله المشروع.',
			modulesDescription:
				'نختار الخصائص معك بعد فهم المهمة. هذه بعض الأجزاء التي قد تحتاجها.',
			practiceEyebrow: 'في التطبيق',
			practiceTitle: 'كيف يعمل النظام يوميا.',
			processEyebrow: 'كيف نعمل',
			processTitle: 'كيف نخطط للعمل ونبنيه ونراجعه.',
		},
		industryPage: {
			patternEyebrow: 'تحديات يومية',
			patternTitle: 'أين يضيع الوقت؟',
			solutionsEyebrow: 'حلول Luxa المناسبة',
			solutionsTitle: 'ما نبنيه عادة هنا.',
			modulesEyebrow: 'وحدات شائعة',
			modulesTitle: 'مهام يمكن للنظام جمعها.',
			operatingEyebrow: 'في التطبيق',
			operatingTitle: 'تابع مهمة عبر النظام.',
			operatingDescription:
				'يجب أن يجعل بناء عمليات الأعمال العمل مرئيا، والموافقات قابلة للتتبع، والتقارير أقل اعتمادا على التجميع اليدوي.',
			relatedEyebrow: 'عمل مرتبط',
			relatedTitle: 'ألق نظرة على مشروع ذي صلة.',
		},
	},
} satisfies Record<
	Locale,
	{
		labels: Record<
			| 'scheduleCall'
			| 'problem'
			| 'built'
			| 'inspectableSnapshot'
			| 'viewBuildDetails'
			| 'openLiveProject'
			| 'deliverable'
			| 'investmentGuidance',
			string
		>;
		booking: { title: string; description: string };
		solutionPage: Record<
			| 'audienceEyebrow'
			| 'audienceTitle'
			| 'problemsEyebrow'
			| 'problemsTitle'
			| 'modulesEyebrow'
			| 'modulesTitle'
			| 'modulesDescription'
			| 'practiceEyebrow'
			| 'practiceTitle'
			| 'processEyebrow'
			| 'processTitle',
			string
		>;
		industryPage: Record<
			| 'patternEyebrow'
			| 'patternTitle'
			| 'solutionsEyebrow'
			| 'solutionsTitle'
			| 'modulesEyebrow'
			| 'modulesTitle'
			| 'operatingEyebrow'
			| 'operatingTitle'
			| 'operatingDescription'
			| 'relatedEyebrow'
			| 'relatedTitle',
			string
		>;
	}
>;

export const pricingPageCopy = {
	en: {
		hero: {
			eyebrow: 'Pricing guidance',
			title: 'Plan a budget for what you need to build.',
			description:
				'A tool for one approval process is a different project from a learning platform with payments and several staff roles. These ranges give you a starting point; we agree on a quote once the work is defined.',
		},
		rangeNote:
			'All ranges are guidance, not quotes. Final scope and investment are confirmed after the Platform Audit and System Blueprint.',
		factors: {
			eyebrow: 'What moves the range',
			title: 'What affects the price?',
			description:
				'The work involved depends on what the system must do and how it connects to what you already use.',
		},
		includedTitle: 'Included in every engagement',
		excludedTitle: 'Not included by default',
		faq: {
			eyebrow: 'Common questions',
			title: 'Questions about cost and working together.',
			description:
				'Here are answers to the questions you may have before getting in touch.',
		},
		booking: {
			title: 'Let’s talk about your budget and priorities.',
			description:
				'Tell us what matters most. We’ll discuss what the project could involve and what we need to know before quoting.',
		},
	},
	ar: {
		hero: {
			eyebrow: 'إرشاد التسعير',
			title: 'خطط لميزانية ما تحتاج إلى بنائه.',
			description:
				'أداة لإجراء موافقة واحد تختلف عن منصة تعلم تشمل المدفوعات وأدواراً متعددة للفريق. تمنحك هذه النطاقات نقطة بداية، ونتفق على السعر بعد تحديد العمل المطلوب.',
		},
		rangeNote:
			'كل النطاقات إرشادية وليست عروض أسعار. يتم تأكيد النطاق والاستثمار بعد تدقيق المنصة ومخطط النظام.',
		factors: {
			eyebrow: 'ما الذي يحرك النطاق',
			title: 'ما الذي يؤثر في السعر؟',
			description:
				'يعتمد حجم العمل على ما يجب أن يفعله النظام وكيف يتصل بالأدوات التي تستخدمها.',
		},
		includedTitle: 'مشمول في كل مشروع',
		excludedTitle: 'غير مشمول افتراضيا',
		faq: {
			eyebrow: 'أسئلة شائعة',
			title: 'أسئلة عن التكلفة والعمل معنا.',
			description:
				'إجابات عن الأسئلة التي قد تخطر ببالك قبل التواصل معنا.',
		},
		booking: {
			title: 'لنتحدث عن ميزانيتك وأولوياتك.',
			description:
				'أخبرنا بما يهمك أكثر. نناقش ما قد يشمله المشروع وما نحتاج إلى معرفته قبل تقديم السعر.',
		},
	},
} satisfies Record<
	Locale,
	{
		hero: { eyebrow: string; title: string; description: string };
		rangeNote: string;
		factors: { eyebrow: string; title: string; description: string };
		includedTitle: string;
		excludedTitle: string;
		faq: { eyebrow: string; title: string; description: string };
		booking: { title: string; description: string };
	}
>;

export const aboutPageCopy = {
	en: {
		hero: {
			eyebrow: 'About Luxa',
			title: 'Your team’s time should go into the work.',
			description:
				'We build Luxa around a simple belief: people should be able to do their jobs without constantly chasing information. Our work brings records, tasks, and decisions into software that makes sense to the people using it.',
		},
		beliefsHeading: {
			eyebrow: 'What we believe',
			title: 'What you can expect from us.',
		},
		buildHeading: {
			eyebrow: 'What we build',
			title: 'From student records to customer accounts.',
			description:
				'The setting changes, but the questions are similar: who needs this information, what can they do with it, and what happens next?',
		},
		processHeading: {
			eyebrow: 'How we work',
			title: 'You should know what we’re building and why.',
			description:
				'We work through planning, design, development, and testing in stages you can review. We agree on the scope and deliverables with you before the work starts.',
		},
		standardsHeading: {
			eyebrow: 'Engineering standards',
			title: 'Software your team can keep using.',
			description:
				'We choose technology with maintenance, running costs, and your team’s needs in mind. The work includes how people sign in, who can change records, and how updates are released.',
		},
		beliefs: [
			{
				title: 'Understand the work first',
				description:
					'We ask your team to walk us through real tasks. That helps us keep what works and find the steps that need to change.',
			},
			{
				title: 'Ask before we build',
				description:
					'We discuss the problem, the people involved, and the constraints before recommending software. A familiar tool may already solve part of it.',
			},
			{
				title: 'Be clear about the scope',
				description:
					'We explain what is included, what needs more investigation, and what can wait. You should understand the recommendation before deciding to proceed.',
			},
			{
				title: 'Plan for everyday use',
				description:
					'A useful screen is only part of the job. We also plan permissions, record history, testing, and handover so your team can use and maintain the system.',
			},
		],
		whatWeBuild: [
			{
				title: 'Business dashboards',
				description:
					'Dashboards that bring sales, outstanding work, and team responsibilities into one view.',
			},
			{
				title: 'Custom LMS platforms',
				description:
					'Student portals, paid enrollment, course delivery, and admin operations for education and training businesses.',
			},
			{
				title: 'Internal tools',
				description:
					'Staff workflows, approvals, and internal portals that remove the manual steps holding your operations together.',
			},
			{
				title: 'SaaS portals',
				description:
					'Customer accounts, subscriptions, and admin tools for teams building a software product.',
			},
		],
		bookingDescription:
			'Tell us about a task your team struggles with. We’ll discuss what is happening and what might help.',
	},
	ar: {
		hero: {
			eyebrow: 'عن Luxa',
			title: 'وقت فريقك يستحق أن يذهب لإنجاز العمل.',
			description:
				'نبني Luxa على قناعة بسيطة: ينبغي أن يتمكن الناس من أداء عملهم دون متابعة مستمرة للحصول على المعلومات. نجمع السجلات والمهام والقرارات في برمجيات يفهمها من يستخدمها.',
		},
		beliefsHeading: {
			eyebrow: 'ما نؤمن به',
			title: 'ما يمكنك توقعه منا.',
		},
		buildHeading: {
			eyebrow: 'ما نبنيه',
			title: 'من سجلات الطلاب إلى حسابات العملاء.',
			description:
				'يختلف المجال، لكن الأسئلة متشابهة: من يحتاج هذه المعلومة؟ ماذا يمكنه أن يفعل بها؟ وما الخطوة التالية؟',
		},
		processHeading: {
			eyebrow: 'كيف نعمل',
			title: 'من حقك أن تعرف ما نبنيه ولماذا.',
			description:
				'نمر بالتخطيط والتصميم والتطوير والاختبار في مراحل يمكنك مراجعتها. نتفق معك على النطاق وما سنسلمه قبل بدء العمل.',
		},
		standardsHeading: {
			eyebrow: 'معايير هندسية',
			title: 'برمجيات يستطيع فريقك الاستمرار في استخدامها.',
			description:
				'نختار التقنية مع مراعاة الصيانة وتكاليف التشغيل واحتياجات فريقك. يشمل العمل تسجيل الدخول وصلاحيات تعديل السجلات وطريقة إصدار التحديثات.',
		},
		beliefs: [
			{ title: 'نفهم العمل أولاً', description: 'نطلب من فريقك شرح مهام فعلية. يساعدنا ذلك على الحفاظ على ما يعمل جيداً وتحديد الخطوات التي تحتاج إلى تغيير.' },
			{ title: 'نسأل قبل أن نبني', description: 'نناقش المشكلة والأشخاص المعنيين والقيود قبل اقتراح البرنامج. فقد تحل أداة تستخدمها بالفعل جزءاً منها.' },
			{ title: 'نوضح نطاق العمل', description: 'نشرح ما يشمله المشروع وما يحتاج إلى دراسة وما يمكن تأجيله، حتى تفهم التوصية قبل اتخاذ القرار.' },
			{ title: 'نخطط للاستخدام اليومي', description: 'الشاشة المفيدة جزء من العمل. نخطط أيضاً للصلاحيات وسجل التغييرات والاختبار والتسليم حتى يتمكن فريقك من استخدام النظام وصيانته.' },
		],
		whatWeBuild: [
			{ title: 'لوحات بيانات الأعمال', description: 'لوحات تجمع المبيعات والعمل المتبقي ومسؤوليات الفريق في عرض واحد.' },
			{ title: 'منصات LMS مخصصة', description: 'بوابات طلاب وتسجيل مدفوع وتقديم دورات وتشغيل إدارة للتعليم والتدريب.' },
			{ title: 'أدوات داخلية', description: 'سير عمل وموافقات وبوابات داخلية تزيل الخطوات اليدوية التي تمسك العمليات.' },
			{ title: 'بوابات SaaS', description: 'حسابات عملاء واشتراكات وأدوات إدارة للفرق التي تبني منتجاً برمجياً.' },
		],
		bookingDescription:
			'أخبرنا عن مهمة يجد فريقك صعوبة فيها. نناقش ما يحدث وما قد يساعده.',
	},
} satisfies Record<
	Locale,
	{
		hero: { eyebrow: string; title: string; description: string };
		beliefsHeading: { eyebrow: string; title: string };
		buildHeading: { eyebrow: string; title: string; description: string };
		processHeading: { eyebrow: string; title: string; description: string };
		standardsHeading: { eyebrow: string; title: string; description: string };
		beliefs: { title: string; description: string }[];
		whatWeBuild: { title: string; description: string }[];
		bookingDescription: string;
	}
>;

export const caseStudiesPageCopy = {
	en: {
		hero: {
			eyebrow: 'Case Studies',
			title: 'The work, from problem to screen.',
			description:
				'Explore the projects below to see what each organisation needed, what we designed and built, and how the screens support the work.',
		},
		booking: {
			title: 'Facing a similar problem?',
			description:
				'Tell us which parts feel familiar. We’ll discuss how the problem shows up in your organisation.',
		},
	},
	ar: {
		hero: {
			eyebrow: 'أعمال مختارة',
			title: 'المشروع من المشكلة إلى الشاشة.',
			description:
				'استكشف المشاريع التالية: ما احتاجته كل مؤسسة، وما صممناه وبنيناه، وكيف تدعم الشاشات العمل.',
		},
		booking: {
			title: 'تواجه مشكلة مشابهة؟',
			description:
				'أخبرنا بما يشبه تجربتك. نناقش كيف تظهر المشكلة في مؤسستك.',
		},
	},
} satisfies Record<
	Locale,
	{
		hero: { eyebrow: string; title: string; description: string };
		booking: { title: string; description: string };
	}
>;

export const auditFormCopy = {
	en: {
		projectTypes: [
			'LMS / education platform',
			'Business dashboard',
			'Internal operations tool',
			'SaaS portal',
			'Rebuild of an existing system',
			'Not sure yet',
		],
		systemStatuses: [
			'Spreadsheets and manual tools',
			"Off-the-shelf software we've outgrown",
			'A custom system that needs rework',
			'Starting from nothing',
		],
		improveFirstOptions: [
			'Reporting and visibility',
			'Manual admin work',
			'Customer or learner experience',
			'Payments and billing',
			'All of it: needs mapping',
		],
		budgetRanges: [
			'Exploring: audit first',
			investmentRanges.starter,
			investmentRanges.focused,
			investmentRanges.expanded,
		],
		timelines: ['As soon as possible', 'This quarter', 'Next quarter', 'Researching for later'],
		decisionStages: [
			'I can approve this',
			"I'm preparing the case for a decision maker",
			'Still exploring options',
		],
		nextSteps: ['Email me first', 'Schedule a call', 'Send me next steps'],
		steps: [
			{ label: 'Your business', hint: 'Who we should reply to.' },
			{ label: 'What you need', hint: 'The kind of system on your mind.' },
			{ label: "What's broken", hint: 'In your own words, no jargon needed.' },
			{ label: 'Scope & timing', hint: 'Guidance, not commitment.' },
			{ label: 'Final context', hint: 'How you want to move next.' },
		],
		draftRestored: 'Your homepage answers are already here. Continue with your current setup.',
		errors: {
			email: 'Enter a complete email address, including @ and a domain.',
			problem: 'A sentence or two about the problem helps us prepare properly.',
			required: 'A couple of fields still need an answer before we continue.',
		},
		fields: {
			fullName: 'Full name',
			workEmail: 'Work email',
			company: 'Company',
			website: 'Website',
			optional: 'optional',
			projectType: 'What kind of system do you need?',
			icpCategory: 'Which industry best describes your organization?',
			systemStatus: 'What runs the operation today?',
			problems: "What's breaking down right now?",
			problemsPlaceholder:
				"Manual reporting, scattered spreadsheets, a template LMS you've outgrown.",
			problemsHelp:
				'Plain language is perfect; this is what we read before the call.',
			improveFirst: 'What must improve first?',
			budget: 'Budget range',
			timeline: 'Timeline',
			decisionStage: 'Where are you in the decision?',
			rangeHelp:
				'Ranges are guidance only. The audit turns them into a real number.',
			context: 'Anything else we should know?',
			contextPlaceholder:
				'Existing tools, team size, deadlines, compliance requirements.',
			nextStep: 'Preferred next step',
		},
		progress: (step: number, total: number) => `Step ${step} of ${total}`,
		progressAria: 'Audit form progress',
		noCommitment: 'No commitment. We reply with honest guidance either way.',
		back: 'Back',
		continue: 'Continue',
		submit: 'Request my Platform Audit',
		submitting: 'Sending securely...',
		submitError:
			"We couldn't save your audit request. Your answers are still here—please try again.",
		rateLimitError:
			"We've received several requests from this connection. Please wait ten minutes or email Luxa.",
		success: {
			title: 'Your audit request is in.',
			descriptionEmail:
				"We'll review your context and reply by email, usually within one working day. If you'd rather not wait, pick a time now.",
			descriptionCall:
				"We'll review your context and reply with call times, usually within one working day. If you'd rather not wait, pick a time now.",
			schedule: 'Schedule the call',
			email: 'Email Luxa',
			callCovers: 'What the call covers',
		},
	},
	ar: {
		projectTypes: ['منصة LMS / تعليم', 'لوحة أعمال', 'أداة عمليات داخلية', 'بوابة SaaS', 'إعادة بناء نظام قائم', 'لست متأكدا بعد'],
		systemStatuses: ['جداول وأدوات يدوية', 'برنامج جاهز تجاوزناه', 'نظام مخصص يحتاج إعادة عمل', 'نبدأ من الصفر'],
		improveFirstOptions: ['التقارير والرؤية', 'العمل الإداري اليدوي', 'تجربة العميل أو المتعلم', 'المدفوعات والفوترة', 'كل ذلك يحتاج تخطيطا'],
		budgetRanges: [
			'استكشاف: التدقيق أولا',
			investmentRanges.starter,
			investmentRanges.focused,
			investmentRanges.expanded,
		],
		timelines: ['في أقرب وقت', 'هذا الربع', 'الربع القادم', 'بحث لوقت لاحق'],
		decisionStages: ['يمكنني الموافقة', 'أجهز الحالة لصاحب قرار', 'ما زلت أستكشف الخيارات'],
		nextSteps: ['راسلني أولا', 'حدد مكالمة', 'أرسل الخطوات التالية'],
		steps: [
			{ label: 'عملك', hint: 'من يجب أن نرد عليه.' },
			{ label: 'ما تحتاجه', hint: 'نوع النظام الذي تفكر فيه.' },
			{ label: 'ما المعطل', hint: 'بكلماتك، بلا مصطلحات.' },
			{ label: 'النطاق والتوقيت', hint: 'إرشاد لا التزام.' },
			{ label: 'السياق النهائي', hint: 'كيف تريد التحرك بعد ذلك.' },
		],
		draftRestored: 'إجابات الصفحة الرئيسية موجودة هنا. تابع بتفاصيل نظامك الحالي.',
		errors: {
			email: 'هذا البريد لا يبدو مكتملا. هل يمكنك التحقق منه؟',
			problem: 'جملة أو اثنتان عن المشكلة تساعدنا على التحضير جيدا.',
			required: 'ما زالت بعض الحقول تحتاج إجابة قبل المتابعة.',
		},
		fields: {
			fullName: 'الاسم الكامل',
			workEmail: 'بريد العمل',
			company: 'الشركة',
			website: 'الموقع',
			optional: 'اختياري',
			projectType: 'ما نوع النظام الذي تحتاجه؟',
			icpCategory: 'ما القطاع الذي يصف مؤسستك بشكل أفضل؟',
			systemStatus: 'ما الذي يشغل العملية اليوم؟',
			problems: 'ما الذي يتعطل الآن؟',
			problemsPlaceholder: 'تقارير يدوية، جداول متناثرة، أو LMS جاهز تجاوزته.',
			problemsHelp: 'اللغة البسيطة ممتازة؛ هذا ما نقرؤه قبل المكالمة.',
			improveFirst: 'ما الذي يجب تحسينه أولا؟',
			budget: 'نطاق الميزانية',
			timeline: 'التوقيت',
			decisionStage: 'أين أنت في القرار؟',
			rangeHelp: 'النطاقات إرشادية فقط. يحولها التدقيق إلى رقم حقيقي.',
			context: 'أي شيء آخر يجب أن نعرفه؟',
			contextPlaceholder: 'الأدوات الحالية، حجم الفريق، المواعيد، متطلبات الامتثال.',
			nextStep: 'الخطوة التالية المفضلة',
		},
		progress: (step: number, total: number) => `الخطوة ${step} من ${total}`,
		progressAria: 'تقدم نموذج التدقيق',
		noCommitment: 'بلا التزام. نرد بإرشاد صادق في كل الأحوال.',
		back: 'رجوع',
		continue: 'متابعة',
		submit: 'اطلب تدقيق المنصة',
		submitting: 'جارٍ الإرسال بأمان...',
		submitError: 'تعذر حفظ طلب التدقيق. ما زالت إجاباتك هنا، يرجى المحاولة مرة أخرى.',
		rateLimitError: 'وصلتنا عدة طلبات من هذا الاتصال. انتظر عشر دقائق أو راسل Luxa.',
		success: {
			title: 'وصل طلب التدقيق.',
			descriptionEmail:
				'سنراجع السياق ونرد عبر البريد خلال يوم عمل عادة. إذا كنت لا تريد الانتظار، اختر وقتا الآن.',
			descriptionCall:
				'سنراجع السياق ونرد بأوقات مكالمة خلال يوم عمل عادة. إذا كنت لا تريد الانتظار، اختر وقتا الآن.',
			schedule: 'حدد المكالمة',
			email: 'راسل Luxa',
			callCovers: 'ما الذي تغطيه المكالمة',
		},
	},
} satisfies Record<
	Locale,
	{
		projectTypes: string[];
		systemStatuses: string[];
		improveFirstOptions: string[];
		budgetRanges: string[];
		timelines: string[];
		decisionStages: string[];
		nextSteps: string[];
		steps: { label: string; hint: string }[];
		draftRestored: string;
		errors: { email: string; problem: string; required: string };
		fields: Record<
			| 'fullName'
			| 'workEmail'
			| 'company'
			| 'website'
			| 'optional'
			| 'projectType'
			| 'icpCategory'
			| 'systemStatus'
			| 'problems'
			| 'problemsPlaceholder'
			| 'problemsHelp'
			| 'improveFirst'
			| 'budget'
			| 'timeline'
			| 'decisionStage'
			| 'rangeHelp'
			| 'context'
			| 'contextPlaceholder'
			| 'nextStep',
			string
		>;
		progress: (step: number, total: number) => string;
		progressAria: string;
		noCommitment: string;
		back: string;
		continue: string;
		submit: string;
		submitting: string;
		submitError: string;
		rateLimitError: string;
		success: {
			title: string;
			descriptionEmail: string;
			descriptionCall: string;
			schedule: string;
			email: string;
			callCovers: string;
		};
	}
>;

export const auditPageCopy = {
	en: {
		hero: {
			eyebrow: 'Platform Audit',
			title: 'Diagnosis before development.',
			description:
				'The Platform Audit is a structured review of how your business actually operates, and where a custom system would change that. It ends with a clear recommendation, not a sales pitch.',
			note: 'Five short steps: about three minutes.',
		},
		formTitle: 'Audit request form',
		afterTitle: 'What happens after you submit',
		afterSubmission: [
			{
				title: 'We review your context',
				description:
					'Your workflows, current tools, and problem description are reviewed before any call so the conversation starts informed, not from zero.',
			},
			{
				title: 'You book the audit call',
				description:
					'A focused working session where we map your operations, roles, and gaps between how work happens and what your tools support.',
			},
			{
				title: 'You get a recommendation',
				description:
					"A clear read on what to build, what to skip, and what it would take, including honest guidance if a custom platform isn't the right move yet.",
			},
		],
		looksForTitle: 'What the audit looks for',
		looksFor: [
			'Where manual coordination is absorbing time your team should spend elsewhere',
			'Which workflows are held together by spreadsheets, chat threads, and memory',
			'Where role confusion and missing permissions create risk or rework',
			"What reporting your leadership needs but can't currently see",
			'Which system solves the most first',
		],
		whoTitle: 'Who the audit is for',
		why: {
			eyebrow: 'Why audit first',
			title:
				'Because building the wrong system costs more than diagnosing the right one.',
			description:
				'Platform projects often go wrong at scoping, not development. The audit creates clarity around workflows, roles, and priorities before a line of code is written, which is why every Luxa engagement starts here.',
		},
	},
	ar: {
		hero: {
			eyebrow: 'تدقيق المنصة',
			title: 'تشخيص قبل التطوير.',
			description:
				'تدقيق المنصة مراجعة منظمة لكيف يعمل عملك فعلا، وأين يمكن لنظام مخصص أن يغير ذلك. ينتهي بتوصية واضحة، لا بعرض بيع.',
			note: 'خمس خطوات قصيرة: نحو ثلاث دقائق.',
		},
		formTitle: 'نموذج طلب التدقيق',
		afterTitle: 'ماذا يحدث بعد الإرسال',
		afterSubmission: [
			{ title: 'نراجع السياق', description: 'نراجع سير العمل والأدوات الحالية ووصف المشكلة قبل أي مكالمة حتى يبدأ الحوار من معرفة.' },
			{ title: 'تحجز مكالمة التدقيق', description: 'جلسة عمل مركزة نرسم فيها العمليات والأدوار والفجوات بين طريقة العمل وما تدعمه الأدوات.' },
			{ title: 'تحصل على توصية', description: 'قراءة واضحة لما يجب بناؤه وما يجب تجاوزه وما يتطلبه الأمر، مع توجيه صادق إن لم يكن النظام المخصص هو الخطوة الصحيحة بعد.' },
		],
		looksForTitle: 'ما الذي يبحث عنه التدقيق',
		looksFor: [
			'أين يستهلك التنسيق اليدوي وقت الفريق',
			'أي سير عمل تمسكه الجداول والدردشة والذاكرة',
			'أين يخلق غموض الأدوار والصلاحيات مخاطرة أو إعادة عمل',
			'ما التقارير التي تحتاجها القيادة ولا تراها الآن',
			'أي نظام يحل أكبر قدر أولا',
		],
		whoTitle: 'لمن يناسب التدقيق',
		why: {
			eyebrow: 'لماذا التدقيق أولا',
			title: 'لأن بناء النظام الخطأ أغلى من تشخيص النظام الصحيح.',
			description:
				'تفشل معظم مشاريع المنصات في تحديد النطاق لا في التطوير. يفرض التدقيق وضوحا حول سير العمل والأدوار والأولويات قبل كتابة الكود، لذلك يبدأ كل مشروع Luxa من هنا.',
		},
	},
} satisfies Record<
	Locale,
	{
		hero: { eyebrow: string; title: string; description: string; note: string };
		formTitle: string;
		afterTitle: string;
		afterSubmission: { title: string; description: string }[];
		looksForTitle: string;
		looksFor: string[];
		whoTitle: string;
		why: { eyebrow: string; title: string; description: string };
	}
>;

export const bookCallPageCopy = {
	en: {
		hero: {
			eyebrow: 'Book your audit call',
			title: 'One focused call. A clear platform plan.',
			description:
				'The audit call is a working session, not a pitch. You bring the workflow problem: we bring the questions that turn it into a build recommendation.',
		},
		coversTitle: 'What the call covers',
		callCovers: [
			'Your current workflow: how work actually moves through your team today',
			'Where tools, spreadsheets, and manual steps are creating friction or risk',
			'The roles and permissions your system needs to support',
			'What a right-sized build plan looks like, including honest scope guidance',
		],
		fitTitle: "You're a good fit if",
		goodFit: [
			'You have a real operational or platform problem, not just an idea',
			"You're the decision maker, or you're preparing the case for one",
			'You want a system matched to your workflow, not another template',
		],
		auditNudge: {
			title: "Haven't submitted the audit form yet?",
			description:
				'Start there, it gives us the context to make the call productive from the first minute.',
			cta: 'Go to the audit form',
		},
		scheduler: {
			title: 'Choose a time',
			description:
				"Pick a slot that works for you, or email us and we'll coordinate directly. Either way, you'll get a confirmation and a short prep note.",
			schedule: 'Schedule the audit call',
			email: 'Email',
			note: 'No pitch, no obligation: a working session on your system.',
		},
	},
	ar: {
		hero: {
			eyebrow: 'احجز مكالمة التدقيق',
			title: 'مكالمة مركزة واحدة. خطة منصة واضحة.',
			description:
				'مكالمة التدقيق جلسة عمل لا عرض بيع. أنت تحضر مشكلة سير العمل، ونحن نحضر الأسئلة التي تحولها إلى توصية بناء.',
		},
		coversTitle: 'ما الذي تغطيه المكالمة',
		callCovers: [
			'سير العمل الحالي: كيف يتحرك العمل داخل فريقك اليوم',
			'أين تخلق الأدوات والجداول والخطوات اليدوية احتكاكا أو مخاطرة',
			'الأدوار والصلاحيات التي يجب أن يدعمها النظام',
			'كيف تبدو خطة بناء مناسبة الحجم مع توجيه صادق للنطاق',
		],
		fitTitle: 'أنت مناسب إذا',
		goodFit: [
			'لديك مشكلة تشغيلية أو منصة حقيقية، لا فكرة فقط',
			'أنت صاحب القرار أو تجهز الحالة لصاحب قرار',
			'تريد نظاما مطابقا لسير عملك، لا قالبا آخر',
		],
		auditNudge: {
			title: 'لم ترسل نموذج التدقيق بعد؟',
			description:
				'ابدأ من هناك؛ فهو يعطينا السياق لجعل المكالمة منتجة من الدقيقة الأولى.',
			cta: 'اذهب إلى نموذج التدقيق',
		},
		scheduler: {
			title: 'اختر وقتا',
			description:
				'اختر وقتا يناسبك، أو راسلنا وسننسق مباشرة. في كلتا الحالتين ستحصل على تأكيد وملاحظة تحضير قصيرة.',
			schedule: 'حدد مكالمة التدقيق',
			email: 'راسل',
			note: 'بلا عرض بيع ولا التزام: جلسة عمل حول نظامك.',
		},
	},
} satisfies Record<
	Locale,
	{
		hero: { eyebrow: string; title: string; description: string };
		coversTitle: string;
		callCovers: string[];
		fitTitle: string;
		goodFit: string[];
		auditNudge: { title: string; description: string; cta: string };
		scheduler: {
			title: string;
			description: string;
			schedule: string;
			email: string;
			note: string;
		};
	}
>;

export const pricingCardCopy = {
	en: {
		recommended: 'Recommended',
		from: 'from',
		bestFor: 'Best for',
		essentials: 'Essentials',
		defaultNote: 'Scope confirmed after audit',
		defaultBestFor: 'Custom platform planning',
		auditFirst: 'Audit first',
		blueprintBeforeBuild: 'Blueprint before build',
		scopeFollowsReality: 'Scope follows reality.',
		scopeDescription:
			'Investment is confirmed after the workflow, roles, and integration shape are clear.',
	},
	ar: {
		recommended: 'موصى به',
		from: 'من',
		bestFor: 'الأفضل لـ',
		essentials: 'الأساسيات',
		defaultNote: 'النطاق يؤكد بعد التدقيق',
		defaultBestFor: 'تخطيط منصة مخصصة',
		auditFirst: 'التدقيق أولا',
		blueprintBeforeBuild: 'مخطط قبل البناء',
		scopeFollowsReality: 'النطاق يتبع الواقع.',
		scopeDescription:
			'يتم تأكيد الاستثمار بعد وضوح سير العمل والأدوار والتكاملات.',
	},
} satisfies Record<Locale, Record<string, string>>;

export const caseStudyDetailCopy = {
	en: {
		metadataTitleSuffix: 'Case Studies',
		metadataFallbackDescription: 'A Luxa platform case study.',
		eyebrow: 'Case study',
		openLiveProject: 'Open live project',
		context: 'Context',
		problem: 'The problem',
		constraints: 'Constraints',
		designed: 'What Luxa designed',
		built: 'What Luxa built',
		snapshotEvidence: 'Snapshot evidence',
		qualitativeOutcome: 'Qualitative outcome',
		meaning: 'What this means for similar businesses',
		keyModules: 'Key modules',
		stack: 'Stack',
		bookingTitle: 'Working through a similar problem?',
		bookingDescription:
			"Book a Platform Audit and we'll map the workflow, the platform gap, and the right build plan for your situation.",
	},
	ar: {
		metadataTitleSuffix: 'أعمال مختارة',
		metadataFallbackDescription: 'دراسة حالة لمنصة من Luxa.',
		eyebrow: 'دراسة حالة',
		openLiveProject: 'افتح المشروع المباشر',
		context: 'السياق',
		problem: 'المشكلة',
		constraints: 'القيود',
		designed: 'ما صممته Luxa',
		built: 'ما بنته Luxa',
		snapshotEvidence: 'لقطات قابلة للفحص',
		qualitativeOutcome: 'الأثر النوعي',
		meaning: 'ماذا يعني ذلك للأعمال المشابهة',
		keyModules: 'الوحدات الأساسية',
		stack: 'التقنية',
		bookingTitle: 'تعمل على مشكلة مشابهة؟',
		bookingDescription:
			'احجز تدقيق منصة وسنرسم سير العمل وفجوة المنصة وخطة البناء المناسبة لحالتك.',
	},
} satisfies Record<Locale, Record<string, string>>;

export const notFoundPageCopy = {
	en: {
		metadataTitle: 'Page Not Found',
		metadataDescription:
			'This page is not available, but the path back to Luxa is simple.',
		eyebrow: '404 : ROUTE NOT FOUND',
		titleStart: 'Even the best systems need a clear',
		titleAccent: 'route',
		titleEnd: '.',
		description:
			'This page is not available. Return home, book a Platform Audit, or view Luxa case studies.',
		returnHome: 'Return Home',
		startAudit: 'Book a Platform Audit',
		viewWork: 'View Case Studies',
	},
	ar: {
		metadataTitle: 'الصفحة غير موجودة',
		metadataDescription:
			'هذه الصفحة غير متاحة، لكن طريق العودة إلى Luxa واضح.',
		eyebrow: '404 : المسار غير موجود',
		titleStart: 'حتى أفضل الأنظمة تحتاج إلى',
		titleAccent: 'مسار',
		titleEnd: ' واضح.',
		description:
			'هذه الصفحة غير متاحة، لكن طريق العودة إلى Luxa واضح. عد إلى الرئيسية، ابدأ التدقيق، أو استكشف الأعمال المختارة.',
		returnHome: 'العودة للرئيسية',
		startAudit: 'ابدأ التدقيق',
		viewWork: 'شاهد الأعمال المختارة',
	},
} satisfies Record<Locale, Record<string, string>>;

export const errorPageCopy = {
	en: {
		eyebrow: 'UNEXPECTED ERROR',
		titleStart: 'Something interrupted the',
		titleAccent: 'workflow',
		titleEnd: '.',
		description:
			'A temporary issue stopped this page from loading. You can retry, return home, or continue to the audit flow.',
		reference: 'Reference',
		tryAgain: 'Try again',
		returnHome: 'Return Home',
		startAudit: 'Book a Platform Audit',
	},
	ar: {
		eyebrow: 'خطأ غير متوقع',
		titleStart: 'حدث ما أوقف',
		titleAccent: 'سير العمل',
		titleEnd: '.',
		description:
			'منعت مشكلة مؤقتة تحميل هذه الصفحة. يمكنك المحاولة مرة أخرى، أو العودة للرئيسية، أو المتابعة إلى مسار التدقيق.',
		reference: 'المرجع',
		tryAgain: 'حاول مرة أخرى',
		returnHome: 'العودة للرئيسية',
		startAudit: 'ابدأ التدقيق',
	},
} satisfies Record<Locale, Record<string, string>>;

export const conversionPanelCopy = {
	en: {
		title: 'Ready to map the system?',
		description:
			'Start with a Platform Audit, or email Luxa with the workflow problem.',
		scheduleCall: 'Book the audit call',
		emailLuxa: 'Email Luxa',
	},
	ar: {
		title: 'جاهز لرسم النظام؟',
		description:
			'أرسل التفاصيل الأولى، أو حدد مكالمة، أو اسأل عن بناء مخصص.',
		scheduleCall: 'حدد مكالمة',
		emailLuxa: 'راسل Luxa',
	},
} satisfies Record<Locale, Record<string, string>>;

type MockupCopy = {
	dashboardAria: string;
	approvalLogged: string;
	auditTrailUpdated: string;
	operationsOverview: string;
	signedInAs: string;
	admin: string;
	manager: string;
	staff: string;
	viewer: string;
	workflowStatus: string;
	updatedLive: string;
	roleBasedAccess: string;
	metrics: { label: string; value: string; trend: string }[];
	workflows: { name: string; owner: string; status: string }[];
	lmsAria: string;
	studentPortal: string;
	student: string;
	courseModules: string;
	courseProgress: string;
	certificateIssued: string;
	quizPending: string;
	modules: { name: string; done: boolean; current?: boolean }[];
};

export const mockupCopy = {
	en: {
		dashboardAria:
			'Illustrative admin dashboard interface with workflow statuses, approval logs, reporting, and role-based access indicators',
		approvalLogged: 'Approval logged',
		auditTrailUpdated: 'Audit trail updated',
		operationsOverview: 'Operations Overview',
		signedInAs: 'Signed in as',
		admin: 'Admin',
		manager: 'Manager',
		staff: 'Staff',
		viewer: 'Viewer',
		workflowStatus: 'Workflow status',
		updatedLive: 'Updated live',
		roleBasedAccess: 'Role-based access',
		metrics: [
			{ label: 'Active workflows', value: 'Live', trend: 'Reviewed daily' },
			{ label: 'Approvals queue', value: 'Queued', trend: 'Escalations visible' },
			{ label: 'Monthly reports', value: 'Ready', trend: 'Auto-generated' },
		],
		workflows: [
			{ name: 'Enrollment batch, March cohort', owner: 'Admissions', status: 'In review' },
			{ name: 'Instructor payout run', owner: 'Finance', status: 'Approved' },
			{ name: 'Quarterly operations report', owner: 'Operations', status: 'Scheduled' },
			{ name: 'New staff onboarding', owner: 'People', status: 'In progress' },
		],
		lmsAria:
			'Illustrative learner portal interface with course modules, video lesson, progress tracking, and certificate status',
		studentPortal: 'Student Portal',
		student: 'Student',
		courseModules: 'Course modules',
		courseProgress: 'Course progress',
		certificateIssued: 'Certificate issued on completion',
		quizPending: 'Quiz 4 pending',
		modules: [
			{ name: '1. Program Orientation', done: true },
			{ name: '2. Core Foundations', done: true },
			{ name: '3. Applied Practice', done: true },
			{ name: '4. Assessment Basics', done: false, current: true },
			{ name: '5. Final Certification', done: false },
		],
	},
	ar: {
		dashboardAria:
			'واجهة لوحة إدارة توضيحية تعرض حالات سير العمل وسجلات الموافقة والتقارير والوصول حسب الدور',
		approvalLogged: 'تم تسجيل الموافقة',
		auditTrailUpdated: 'تم تحديث سجل التدقيق',
		operationsOverview: 'نظرة عامة على العمليات',
		signedInAs: 'مسجل كـ',
		admin: 'مدير',
		manager: 'مشرف',
		staff: 'فريق',
		viewer: 'مشاهد',
		workflowStatus: 'حالة سير العمل',
		updatedLive: 'تحديث مباشر',
		roleBasedAccess: 'وصول حسب الدور',
		metrics: [
			{ label: 'سير العمل النشط', value: 'مباشر', trend: 'يراجع يوميا' },
			{ label: 'قائمة الموافقات', value: 'بانتظار', trend: 'التصعيد واضح' },
			{ label: 'تقارير شهرية', value: 'جاهزة', trend: 'تولد تلقائيا' },
		],
		workflows: [
			{ name: 'دفعة التسجيل، مجموعة مارس', owner: 'القبول', status: 'قيد المراجعة' },
			{ name: 'صرف مستحقات المدربين', owner: 'المالية', status: 'معتمد' },
			{ name: 'تقرير العمليات الربع سنوي', owner: 'العمليات', status: 'مجدول' },
			{ name: 'تهيئة موظف جديد', owner: 'الفريق', status: 'قيد التنفيذ' },
		],
		lmsAria:
			'واجهة بوابة تعلم توضيحية تعرض وحدات الدورة ودرس فيديو وتتبع التقدم وحالة الشهادة',
		studentPortal: 'بوابة الطالب',
		student: 'طالب',
		courseModules: 'وحدات الدورة',
		courseProgress: 'تقدم الدورة',
		certificateIssued: 'تصدر الشهادة عند الإكمال',
		quizPending: 'اختبار 4 بانتظار',
		modules: [
			{ name: '1. تهيئة البرنامج', done: true },
			{ name: '2. الأسس الرئيسية', done: true },
			{ name: '3. التطبيق العملي', done: true },
			{ name: '4. أساسيات التقييم', done: false, current: true },
			{ name: '5. الشهادة النهائية', done: false },
		],
	},
} satisfies Record<Locale, MockupCopy>;
