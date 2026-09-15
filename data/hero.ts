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
		eyebrow: 'Custom software for growing organisations',
		description:
			'We build learning platforms, dashboards, and internal systems that connect your information and simplify your team’s everyday work.',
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
		eyebrow: 'برمجيات مخصصة للمؤسسات النامية',
		description:
			'نبني منصات تعلم ولوحات بيانات وأنظمة داخلية تربط معلوماتك وتسهّل العمل اليومي لفريقك.',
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
