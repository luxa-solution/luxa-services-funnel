import type { Locale } from '@/lib/locale';

/** Company-approved mission and belief. Keep translations aligned in meaning. */
export const positioning = {
	en: {
		mission: 'Luxa exists to make growing organisations easier to run by building connected systems around the way they actually work.',
		belief: 'Businesses should adapt software to their work, not their work to software.',
	},
	ar: {
		mission: 'تعمل Luxa على تسهيل إدارة المؤسسات النامية ببناء أنظمة مترابطة حول طريقة عملها الفعلية.',
		belief: 'ينبغي أن تكيف المؤسسات البرمجيات لتناسب عملها، لا أن تغير عملها ليتناسب مع البرمجيات.',
	},
} satisfies Record<Locale, { mission: string; belief: string }>;
