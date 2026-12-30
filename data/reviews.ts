import type { Locale } from '@/lib/locale';

type ReviewText = {
	/** Consecutive sentences taken word for word from the full review. */
	excerpt: string;
	/** The full review, one entry per paragraph. */
	full: string[];
	name: string;
	role: string;
};

export type ClientReview = ReviewText & { projectSlug: string };

/**
 * Real client reviews only. The English text is exactly what the client wrote,
 * so do not correct or shorten it. The Arabic is a translation, labelled as one.
 */
const reviews: ({ projectSlug: string } & Record<Locale, ReviewText>)[] = [
	{
		projectSlug: 'bryt-kids',
		en: {
			excerpt:
				'The overall flow, layout and design style were so good that they actually influenced how I rebranded Bryt Kids.',
			full: [
				'Honestly, working with Luxa was a really good experience. The service was surprisingly fast, and I genuinely loved the design they came up with. The overall flow, layout and design style were so good that they actually influenced how I rebranded Bryt Kids.',
				'I appreciate the attention to detail and how smoothly everything came together. If you’re looking for an agency to handle your website, dashboards and overall web experience, I’d definitely recommend Luxa.',
			],
			name: 'Abdulazeez Hasan',
			role: 'Founder, Bryt Kids',
		},
		ar: {
			excerpt:
				'كان تسلسل الموقع وتخطيطه وأسلوب تصميمه جيداً إلى درجة أنه أثّر فعلاً في طريقة تجديدي لهوية Bryt Kids.',
			full: [
				'بصراحة، كان العمل مع Luxa تجربة جيدة جداً. كانت الخدمة سريعة على نحو مفاجئ، وأحببت حقاً التصميم الذي قدموه. كان تسلسل الموقع وتخطيطه وأسلوب تصميمه جيداً إلى درجة أنه أثّر فعلاً في طريقة تجديدي لهوية Bryt Kids.',
				'أقدّر الاهتمام بالتفاصيل وسلاسة سير العمل كله. إذا كنت تبحث عن وكالة تتولى موقعك ولوحات البيانات وتجربتك الرقمية كاملة، فأنا أوصي بـ Luxa بالتأكيد.',
			],
			name: 'عبد العزيز حسن',
			role: 'مؤسس Bryt Kids',
		},
	},
	{
		projectSlug: 'al-muwahhid-concept',
		en: {
			excerpt:
				'The page looks clean, loads fast, and truly represents my work. I truly appreciate their commitment to excellence and highly recommend LUXA Digital Solutions to anyone looking for reliable and top-quality web development services.',
			full: [
				'It has been phenomenal working with LUXA Digital Solutions. As a graphic designer brand, it was decided that a landing page is needed to communicate my creative identity in the modern and professional lens. And of course, considering trust, effective communication and technical expertise, LUXA Digital Solutions stood next to none in my choose. And the team listened carefully to what I wanted, gave helpful suggestions, and delivered everything without hassle. The page looks clean, loads fast, and truly represents my work.',
				'I truly appreciate their commitment to excellence and highly recommend LUXA Digital Solutions to anyone looking for reliable and top-quality web development services.',
			],
			name: 'Al-Muwahhid Concept',
			role: 'Graphic Designer',
		},
		ar: {
			excerpt:
				'الصفحة أنيقة وسريعة التحميل وتمثل عملي بصدق. أقدّر حقاً التزامهم بالتميز، وأوصي بشدة بشركة LUXA Digital Solutions لكل من يبحث عن خدمات تطوير مواقع موثوقة وعالية الجودة.',
			full: [
				'كان العمل مع LUXA Digital Solutions رائعاً. بصفتنا علامة في التصميم الجرافيكي، تقرر أننا نحتاج إلى صفحة تعرض هويتي الإبداعية برؤية حديثة واحترافية. وبالنظر إلى الثقة والتواصل الفعّال والخبرة التقنية، لم يكن لشركة LUXA Digital Solutions منافس في اختياري. استمع الفريق بعناية إلى ما أريده، وقدّم اقتراحات مفيدة، وأنجز كل شيء دون عناء. الصفحة أنيقة وسريعة التحميل وتمثل عملي بصدق.',
				'أقدّر حقاً التزامهم بالتميز، وأوصي بشدة بشركة LUXA Digital Solutions لكل من يبحث عن خدمات تطوير مواقع موثوقة وعالية الجودة.',
			],
			name: 'Al-Muwahhid Concept',
			role: 'مصمم جرافيك',
		},
	},
];

export const reviewCopy = {
	en: {
		title: 'What clients say.',
		link: 'View the project',
		translated: null,
	},
	ar: {
		title: 'ماذا يقول عملاؤنا.',
		link: 'عرض المشروع',
		translated: 'مترجم من الإنجليزية',
	},
} satisfies Record<
	Locale,
	{ title: string; link: string; translated: string | null }
>;

export function getReviews(locale: Locale): ClientReview[] {
	return reviews.map((review) => ({
		projectSlug: review.projectSlug,
		...review[locale],
	}));
}
