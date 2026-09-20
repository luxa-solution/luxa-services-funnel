import type { Locale } from '@/lib/locale';
import type { NavItem } from '@/types/marketing';

type FunnelNavigation = {
	main: NavItem[];
	footer: NavItem[];
};

export const funnelNavigation = {
	en: {
		main: [
			{ label: 'Solutions', href: '/solutions' },
			{ label: 'Work', href: '/case-studies' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'How we work', href: '/#how-we-work' },
		],
		footer: [
			{ label: 'Solutions', href: '/solutions' },
			{ label: 'Case Studies', href: '/case-studies' },
			{ label: 'Request a quote', href: '/pricing' },
			{ label: 'About', href: '/about' },
		],
	},
	ar: {
		main: [
			{ label: 'الحلول', href: '/solutions' },
			{ label: 'الأعمال', href: '/case-studies' },
			{ label: 'التسعير', href: '/pricing' },
			{ label: 'كيف نعمل', href: '/#how-we-work' },
		],
		footer: [
			{ label: 'الحلول', href: '/solutions' },
			{ label: 'دراسات الحالة', href: '/case-studies' },
			{ label: 'طلب عرض سعر', href: '/pricing' },
			{ label: 'من نحن', href: '/about' },
		],
	},
} satisfies Record<Locale, FunnelNavigation>;

export const funnelCopy = {
	en: {
		heroAudit: {
			eyebrow: 'Start with clarity',
			title: 'Your Platform Audit maps:',
			points: [
				'The workflow problem worth solving first',
				'The right system direction and scope',
				'A realistic build and investment path',
			],
		},
			home: {
			viewAllWork: 'View all case studies',
			icpEyebrow: 'Industries we serve',
			icpTitle: 'Built for operations where visibility and control matter.',
			icpDescription:
				'Luxa focuses on ten operating environments where fragmented tools, reporting gaps, and manual coordination create expensive friction.',
			fitEyebrow: 'A practical fit',
			fitTitle: 'For operations that have outgrown the tools holding them together.',
			fitDescription:
				'Luxa is most useful when the workflow matters, the current setup is fragmented, and an off-the-shelf tool cannot close the gap.',
			fitPoints: [
				'Manual reporting or spreadsheet coordination',
				'An existing platform that needs a serious rebuild',
				'A validated workflow ready for a custom system',
			],
			investmentLabel: 'Build guidance',
			investmentDescription:
				'Custom builds typically begin at {amount}. Final scope comes from the Platform Audit.',
			investmentCta: 'See pricing guidance',
		},
		solutions: {
			eyebrow: 'Solutions',
			title: 'What does your team need to get done?',
			description:
				'Enrol learners, check delivery status, approve requests, or manage customer accounts. We build software around those tasks and the people responsible for them.',
			idealFor: 'Common fit',
		},
		booking: {
			eyebrow: 'Platform Audit',
			title: 'Show us where the work gets stuck.',
			description:
				'Bring a task, a problem, or a product idea. We’ll ask how things work today and discuss what could help.',
			points: ['Your current process', 'What needs to change', 'Where to start'],
			primary: 'Book a Platform Audit',
			shortPrimary: 'Book an Audit',
			schedulePrefix: 'Prefer a conversation first?',
			schedule: 'Schedule a call',
		},
		footer: {
			description:
				'We build custom software to help teams spend less time chasing information and more time doing their work.',
			navigationLabel: 'Footer navigation',
		},
	},
	ar: {
		heroAudit: {
			eyebrow: 'ابدأ بالوضوح',
			title: 'يحدد تدقيق المنصة:',
			points: [
				'مشكلة سير العمل التي تستحق الحل أولا',
				'اتجاه النظام والنطاق المناسب',
				'مسارا واقعيا للبناء والاستثمار',
			],
		},
		home: {
			viewAllWork: 'عرض كل دراسات الحالة',
			icpEyebrow: 'القطاعات التي نخدمها',
			icpTitle: 'مصمم لعمليات تكون فيها الرؤية والتحكم أمرين أساسيين.',
			icpDescription:
				'تركز Luxa على عشر بيئات تشغيلية تسبب فيها الأدوات المتفرقة وفجوات التقارير والتنسيق اليدوي احتكاكا مكلفا.',
			fitEyebrow: 'ملاءمة عملية',
			fitTitle: 'للعمليات التي تجاوزت الأدوات التي تجمعها.',
			fitDescription:
				'تكون Luxa أنسب عندما يكون سير العمل مهما، والإعداد الحالي متفرقا، ولا تستطيع أداة جاهزة سد الفجوة.',
			fitPoints: [
				'تقارير يدوية أو تنسيق يعتمد على الجداول',
				'منصة قائمة تحتاج إلى إعادة بناء جادة',
				'سير عمل مثبت وجاهز لنظام مخصص',
			],
			investmentLabel: 'إرشاد البناء',
			investmentDescription:
				'تبدأ المشاريع المخصصة عادة من {amount}. يتحدد النطاق النهائي عبر تدقيق المنصة.',
			investmentCta: 'عرض إرشاد التسعير',
		},
		solutions: {
			eyebrow: 'الحلول',
			title: 'ما الذي يحتاج فريقك إلى إنجازه؟',
			description:
				'تسجيل متعلمين أو متابعة تسليم أو اعتماد طلبات أو إدارة حسابات العملاء. نبني البرنامج حول هذه المهام ومن يتولاها.',
			idealFor: 'ملاءمة شائعة',
		},
		booking: {
			eyebrow: 'تدقيق المنصة',
			title: 'أرنا أين يتعطل العمل.',
			description:
				'شاركنا مهمة أو مشكلة أو فكرة منتج. نسأل كيف يجري العمل اليوم ونناقش ما قد يساعدك.',
			points: ['طريقتك الحالية', 'ما يحتاج إلى تغيير', 'من أين نبدأ'],
			primary: 'احجز تدقيق المنصة',
			shortPrimary: 'احجز التدقيق',
			schedulePrefix: 'تفضل محادثة أولا؟',
			schedule: 'حدّد موعد مكالمة',
		},
		footer: {
			description: 'نبني برمجيات مخصصة لتقضي الفرق وقتاً أقل في البحث عن المعلومات ووقتاً أكثر في إنجاز العمل.',
			navigationLabel: 'تنقل التذييل',
		},
	},
} satisfies Record<
	Locale,
	{
		heroAudit: { eyebrow: string; title: string; points: string[] };
		home: {
			viewAllWork: string;
			icpEyebrow: string;
			icpTitle: string;
			icpDescription: string;
			fitEyebrow: string;
			fitTitle: string;
			fitDescription: string;
			fitPoints: string[];
			investmentLabel: string;
			investmentDescription: string;
			investmentCta: string;
		};
		solutions: {
			eyebrow: string;
			title: string;
			description: string;
			idealFor: string;
		};
		booking: {
			eyebrow: string;
			title: string;
			description: string;
			points: string[];
			primary: string;
			shortPrimary: string;
			schedulePrefix: string;
			schedule: string;
		};
		footer: {
			description: string;
			navigationLabel: string;
		};
	}
>;
