import type { Locale } from '@/lib/locale';

type Benefit = { title: string; description: string };
type HeroCopy = {
	eyebrow: string;
	description: string;
	benefitsLabel: string;
	benefits: [Benefit, Benefit];
};

export const heroCopy = {
	en: {
		eyebrow: 'Software architecture, design & development · Nigeria',
		description:
			'When disconnected tools slow your team down, or a new idea needs the right foundation, Luxa helps you plan, design, and build the software your business needs.',
		benefitsLabel: 'How we approach your platform',
		benefits: [
			{
				title: 'Built around your work',
				description: 'Your people and processes shape the platform.',
			},
			{
				title: 'Connect what you have',
				description: 'Bring useful tools together before adding new ones.',
			},
		],
	},
	ar: {
		eyebrow: 'هندسة البرمجيات وتصميمها وتطويرها · نيجيريا',
		description:
			'عندما تعطل الأدوات المنفصلة فريقك أو تحتاج فكرة جديدة إلى أساس مناسب، تساعدك Luxa على تخطيط وتصميم وبناء البرنامج الذي يحتاجه عملك.',
		benefitsLabel: 'كيف نعمل على منصتك',
		benefits: [
			{
				title: 'مصمم لطريقة عملك',
				description: 'نبني المنصة وفق احتياجات فريقك وإجراءات عملك.',
			},
			{
				title: 'اربط أدواتك الحالية',
				description: 'نربط الأدوات المفيدة قبل إضافة أدوات جديدة.',
			},
		],
	},
} satisfies Record<Locale, HeroCopy>;
