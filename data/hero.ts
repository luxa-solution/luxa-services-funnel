import type { Locale } from '@/lib/locale';

type HeroCopy = {
	eyebrow: string;
	description: string;
	bookingHint: string;
	benefits: [string, string, string];
	proofEyebrow: string;
	proofTitle: string;
};

export const heroCopy = {
	en: {
		eyebrow: 'Custom platforms. Connected operations.',
		description:
			'Bring your people, information, and everyday work together. We build learning platforms, dashboards, and internal systems around how your organisation actually works.',
		bookingHint: 'Start with a conversation about what you want to improve.',
		benefits: [
			'Built around your workflow',
			'Connect the tools you rely on',
			'A clear next step for your platform',
		],
		proofEyebrow: 'Explore our work',
		proofTitle: 'See connected systems in practice.',
	},
	ar: {
		eyebrow: 'منصات مخصصة. أعمال مترابطة.',
		description:
			'اجمع فريقك ومعلوماتك ومهامك اليومية في أنظمة مترابطة. نبني منصات تعلم ولوحات بيانات وأنظمة داخلية تناسب طريقة عمل مؤسستك.',
		bookingHint: 'ابدأ بمحادثة حول ما تريد تحسينه.',
		benefits: [
			'مصمم لطريقة عملك',
			'ربط الأدوات التي تعتمد عليها',
			'خطوة تالية واضحة لمنصتك',
		],
		proofEyebrow: 'استكشف أعمالنا',
		proofTitle: 'شاهد كيف نربط الأنظمة عملياً.',
	},
} satisfies Record<Locale, HeroCopy>;
