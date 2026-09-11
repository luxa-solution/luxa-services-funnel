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
		],
		footer: [
			{ label: 'Solutions', href: '/solutions' },
			{ label: 'Case Studies', href: '/case-studies' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'About', href: '/about' },
		],
	},
	ar: {
		main: [
			{ label: 'الحلول', href: '/solutions' },
			{ label: 'الأعمال', href: '/case-studies' },
			{ label: 'التسعير', href: '/pricing' },
		],
		footer: [
			{ label: 'الحلول', href: '/solutions' },
			{ label: 'دراسات الحالة', href: '/case-studies' },
			{ label: 'التسعير', href: '/pricing' },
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
			title: 'Systems shaped around the work.',
			description:
				'Luxa designs the operating layer your team, customers, or learners actually need. Start with the workflow; choose the right system after.',
			idealFor: 'Common fit',
		},
		booking: {
			eyebrow: 'Platform Audit',
			title: 'Bring the workflow problem. Leave with a clear build direction.',
			description:
				'We will review what is breaking, what the system needs to control, and whether the right move is to build, rebuild, or improve what you already have.',
			points: ['Workflow diagnosis', 'Recommended scope', 'Investment direction'],
			primary: 'Book a Platform Audit',
			shortPrimary: 'Book an Audit',
			schedulePrefix: 'Prefer a conversation first?',
			schedule: 'Schedule a call',
		},
		footer: {
			description:
				'Custom business systems built around the way your operation actually works.',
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
			title: 'أنظمة تتشكل حول العمل.',
			description:
				'تصمم Luxa طبقة التشغيل التي يحتاجها فريقك أو عملاؤك أو المتعلمون فعلا. نبدأ من سير العمل ثم نختار النظام المناسب.',
			idealFor: 'ملاءمة شائعة',
		},
		booking: {
			eyebrow: 'تدقيق المنصة',
			title: 'أحضر مشكلة سير العمل. واخرج باتجاه واضح للبناء.',
			description:
				'سنراجع ما يتعطل، وما الذي يجب أن يتحكم فيه النظام، وهل الخطوة الصحيحة هي البناء أو إعادة البناء أو تحسين ما لديك.',
			points: ['تشخيص سير العمل', 'نطاق موصى به', 'اتجاه الاستثمار'],
			primary: 'احجز تدقيق المنصة',
			shortPrimary: 'احجز التدقيق',
			schedulePrefix: 'تفضل محادثة أولا؟',
			schedule: 'حدّد موعد مكالمة',
		},
		footer: {
			description: 'أنظمة أعمال مخصصة مبنية حول طريقة عمل عملياتك الفعلية.',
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
