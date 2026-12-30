import type { Locale } from '@/lib/locale';
export const funnelImprovements = {
	en: {
		heroTitle: 'Less chasing updates. More moving work forward.',
		heroDescription:
			'Luxa helps organisations replace disconnected tools and repeated manual work with systems that make important workflows easier to run.',
		heroNote:
			'Start with your workflow and current tools. Understand what to improve, connect, or build before committing to development.',
		problemEyebrow: 'Sound familiar?',
		problemTitle: 'Work gets harder when your tools don’t work together.',
		problemDescription:
			'You may not need more software. You need fewer gaps between the people, information, and steps that keep your organisation running.',
		problems: [
			{
				title: 'The same information gets entered twice.',
				description:
					'Your team moves details between spreadsheets, forms, and separate tools instead of moving the work forward.',
			},
			{
				title: 'Reporting starts with chasing people.',
				description:
					'Managers wait for updates because nobody can see progress, payments, or outstanding tasks in one place.',
			},
			{
				title: 'Customers have to call for an update.',
				description:
					'Staff answer the same questions while customers or learners wait to find out what happens next.',
			},
			{
				title: 'One person holds the operation together.',
				description:
					'Important steps live in someone’s memory or WhatsApp messages. When they are away, work stalls.',
			},
		],
		workEyebrow: 'Selected work',
		workTitle: 'Real work. Clear context.',
		workDescription:
			'Education platforms, business websites, our own sales workspace, and ongoing startup work. A small selection with clear status and product evidence.',
		workPageTitle: 'A closer look at what Luxa has built.',
		workPageDescription:
			'Explore six selected projects, with their business context, current status, and available screenshots.',
		workContext: 'View project context',
		visit: 'Visit website',
		completed: 'Completed',
		ongoing: 'Ongoing',
		inDevelopment: 'In development',
		openImage: 'Open full-size screenshot',
		newTab: 'opens in a new tab',
		placeholder: 'Product screenshot coming soon',
		placeholderCaption: 'Image placeholder · no product interface shown',
		enables: 'What the work enables',
		industry: 'Industry',
		status: 'Project status',
		back: 'Back to selected work',
		auditLink: 'See how the audit works',
	},
	ar: {
		heroTitle: 'وقت أقل لملاحقة التحديثات. وتقدم أكبر في العمل.',
		heroDescription:
			'تساعد لوكسا المؤسسات على ربط الأدوات المتفرقة وتقليل العمل اليدوي المتكرر بأنظمة تسهّل إدارة إجراءات العمل المهمة.',
		heroNote:
			'نبدأ بإجراءات العمل وأدواتك الحالية. نفهم ما يحتاج إلى تحسين أو ربط أو بناء قبل الالتزام بالتطوير.',
		problemEyebrow: 'هل تواجه هذه المواقف؟',
		problemTitle: 'يصبح العمل أصعب عندما لا تتكامل أدواتك.',
		problemDescription:
			'قد لا تحتاج إلى برنامج إضافي، بل إلى تقليل الفجوات بين الأشخاص والمعلومات والخطوات التي يعتمد عليها عمل مؤسستك.',
		problems: [
			{
				title: 'تُدخل المعلومات نفسها أكثر من مرة.',
				description:
					'ينقل فريقك التفاصيل بين الجداول والنماذج والأدوات المنفصلة بدلاً من إنجاز العمل.',
			},
			{
				title: 'تبدأ التقارير بملاحقة الأشخاص.',
				description:
					'ينتظر المديرون التحديثات لعدم وجود رؤية واحدة للتقدم والمدفوعات والمهام المعلقة.',
			},
			{
				title: 'يضطر العملاء إلى الاتصال لمعرفة المستجدات.',
				description:
					'يجيب الموظفون عن الأسئلة نفسها بينما ينتظر العملاء أو المتعلمون معرفة الخطوة التالية.',
			},
			{
				title: 'يعتمد سير العمل على شخص واحد.',
				description:
					'تظل الخطوات المهمة في ذاكرة شخص أو في رسائل واتساب. وعندما يغيب، يتعطل العمل.',
			},
		],
		workEyebrow: 'أعمال مختارة',
		workTitle: 'أعمال حقيقية. وسياق واضح.',
		workDescription:
			'منصات تعليمية ومواقع أعمال ونظام المبيعات الخاص بنا وعمل مستمر لشركة ناشئة. مجموعة مختارة مع حالة واضحة وأدلة من الواجهات.',
		workPageTitle: 'نظرة أقرب إلى ما بنته لوكسا.',
		workPageDescription:
			'استكشف ستة مشاريع مختارة مع سياق العمل والحالة الحالية ولقطات الواجهات المتاحة.',
		workContext: 'سياق المشروع',
		visit: 'زيارة الموقع',
		completed: 'مكتمل',
		ongoing: 'قيد التطوير',
		inDevelopment: 'قيد التطوير',
		openImage: 'فتح لقطة الواجهة بالحجم الكامل',
		newTab: 'يفتح في علامة تبويب جديدة',
		placeholder: 'لقطة الواجهة ستُضاف قريباً',
		placeholderCaption: 'صورة مؤقتة · لا تعرض واجهة المنتج',
		enables: 'ما يتيحه هذا العمل',
		industry: 'القطاع',
		status: 'حالة المشروع',
		back: 'العودة إلى الأعمال المختارة',
		auditLink: 'كيف تتم مراجعة المنصة',
	},
} satisfies Record<
	Locale,
	{
		heroTitle: string;
		heroDescription: string;
		heroNote: string;
		problemEyebrow: string;
		problemTitle: string;
		problemDescription: string;
		problems: { title: string; description: string }[];
		workEyebrow: string;
		workTitle: string;
		workDescription: string;
		workPageTitle: string;
		workPageDescription: string;
		workContext: string;
		visit: string;
		completed: string;
		ongoing: string;
		inDevelopment: string;
		openImage: string;
		newTab: string;
		placeholder: string;
		placeholderCaption: string;
		enables: string;
		industry: string;
		status: string;
		back: string;
		auditLink: string;
	}
>;
