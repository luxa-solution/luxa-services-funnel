import type { Locale } from '@/lib/locale';

type Point = { title: string; description: string };
type StartingPoint = Point & { id: string; questions: string[]; next: string };
type BuyerJourneyCopy = {
	startEyebrow: string; startTitle: string; startDescription: string;
	choicesLabel: string; questionsLabel: string; enquiry: string;
	startingPoints: StartingPoint[];
	auditTitle: string; auditDescription: string; auditTerms: string;
	auditOutputs: Point[];
	journeyTitle: string; journeyDescription: string; journey: Point[];
	assuranceTitle: string; assurances: Point[];
	proofLabel: string; internalLabel: string;
};

export const buyerJourney = {
	en: {
		startEyebrow: 'Find your starting point',
		startTitle: 'What needs to work better?',
		startDescription: 'You may need a new platform, a focused fix, or a clearer plan. Choose the situation closest to yours to see what we would explore first.',
		choicesLabel: 'Choose your project situation',
		questionsLabel: 'Useful questions to bring to your audit',
		enquiry: 'Tell us about your project',
		startingPoints: [
			{ id: 'build', title: 'Build a new platform', description: 'Turn a business process or product idea into software people can use.', questions: ['Who will use it, and what must they be able to do?', 'Which workflow needs to work at launch?', 'Does it need a web app, mobile app, or both?'], next: 'Start with architecture and scope, then design and build the first useful release.' },
			{ id: 'improve', title: 'Fix or improve a system', description: 'Address broken journeys, manual work, or tools that no longer fit.', questions: ['Where does the problem happen, and who is affected?', 'What should happen instead?', 'What existing tools and data need to stay?'], next: 'Review the affected workflow and technical constraints before choosing a focused fix, integration, or rebuild.' },
			{ id: 'plan', title: 'Audit, plan, or design', description: 'Make the next software decision with a clearer view of the work involved.', questions: ['Which decision are you trying to make?', 'What exists today: an idea, designs, code, or a live system?', 'What would you need to know to move forward?'], next: 'Agree a review around your decision. Findings can inform architecture, interface design, priorities, or implementation scope.' },
		],
		auditTitle: 'A clearer decision before the next investment.',
		auditDescription: 'Start by discussing what you want to build or improve. We agree what needs reviewing and which outputs will help you decide.',
		auditTerms: 'Audit scope, duration, deliverables, and any fee are agreed before work begins. Depending on the review, an audit may be free or paid. Booking a conversation does not commit you to a build.',
		auditOutputs: [
			{ title: 'Understand the problem', description: 'Review the relevant workflow, existing software, and constraints.' },
			{ title: 'Choose a direction', description: 'Compare a targeted fix, better connections, new design, or a custom build.' },
			{ title: 'Define the next scope', description: 'Identify priorities and what needs further architecture, design, or development work.' },
		],
		journeyTitle: 'Know what comes next—and what you are agreeing to.',
		journeyDescription: 'Each stage has an agreed scope. A focused fix may need a shorter path; a full platform needs a more detailed plan.',
		journey: [
			{ title: 'Platform Audit', description: 'Understand the need and agree the depth of review. Decide what deserves attention first.' },
			{ title: 'Blueprint & design', description: 'Map users, workflows, architecture, and screens. Agree the deliverables and cost before starting this phase.' },
			{ title: 'Build & launch', description: 'Implement in reviewable milestones, test the agreed workflows, and prepare your team for handover.' },
			{ title: 'Care & improvement', description: 'Agree the support and future changes your platform needs as your business develops.' },
		],
		assuranceTitle: 'The practical details belong in the plan.',
		assurances: [
			{ title: 'Scope & milestones', description: 'Define what is included, how progress will be reviewed, and how changes affect cost and timing.' },
			{ title: 'Access & data', description: 'Identify who can view or change records and what needs protecting, migrating, or connecting.' },
			{ title: 'Ownership & handover', description: 'Agree source-code access, hosting accounts, documentation, and responsibilities before delivery.' },
			{ title: 'Support after launch', description: 'Clarify ongoing support, third-party costs, and the process for future improvements.' },
		],
		proofLabel: 'Live project', internalLabel: 'Live · Luxa’s own operations',
	},
	ar: {
		startEyebrow: 'حدد نقطة البداية',
		startTitle: 'ما الذي يحتاج إلى العمل بشكل أفضل؟',
		startDescription: 'قد تحتاج إلى منصة جديدة أو إصلاح محدد أو خطة أوضح. اختر الحالة الأقرب إليك لترى ما ندرسه أولاً.',
		choicesLabel: 'اختر حالة مشروعك', questionsLabel: 'أسئلة مفيدة لمناقشتها في التدقيق', enquiry: 'أخبرنا عن مشروعك',
		startingPoints: [
			{ id: 'build', title: 'بناء منصة جديدة', description: 'حوّل إجراء عمل أو فكرة منتج إلى برنامج يمكن استخدامه.', questions: ['من سيستخدمه وما المهام التي يجب أن ينجزها؟', 'ما سير العمل الضروري عند الإطلاق؟', 'هل تحتاج إلى تطبيق ويب أم جوال أم كليهما؟'], next: 'نبدأ بهندسة النظام ونطاق العمل، ثم نصمم ونبني أول إصدار مفيد.' },
			{ id: 'improve', title: 'إصلاح نظام أو تحسينه', description: 'عالج المسارات المعطلة والعمل اليدوي والأدوات التي لم تعد مناسبة.', questions: ['أين تحدث المشكلة ومن يتأثر بها؟', 'ما الذي يجب أن يحدث بدلاً من ذلك؟', 'ما الأدوات والبيانات التي يجب الاحتفاظ بها؟'], next: 'نراجع سير العمل والقيود التقنية قبل اختيار إصلاح محدد أو ربط أدوات أو إعادة البناء.' },
			{ id: 'plan', title: 'التدقيق أو التخطيط أو التصميم', description: 'اتخذ قرارك البرمجي التالي بفهم أوضح للعمل المطلوب.', questions: ['ما القرار الذي تحاول اتخاذه؟', 'ما المتاح الآن: فكرة أم تصاميم أم كود أم نظام يعمل؟', 'ما المعلومات التي تحتاجها للمضي قدماً؟'], next: 'نتفق على مراجعة تخدم قرارك. قد توجه النتائج هندسة النظام أو تصميم الواجهات أو الأولويات أو نطاق التنفيذ.' },
		],
		auditTitle: 'قرار أوضح قبل الاستثمار التالي.',
		auditDescription: 'نبدأ بمناقشة ما تريد بناءه أو تحسينه، ثم نتفق على ما يحتاج إلى مراجعة والمخرجات التي تساعدك على القرار.',
		auditTerms: 'نتفق على نطاق التدقيق ومدته ومخرجاته وأي رسوم قبل بدء العمل. قد يكون التدقيق مجانياً أو مدفوعاً بحسب المراجعة. حجز محادثة لا يلزمك بمشروع بناء.',
		auditOutputs: [
			{ title: 'فهم المشكلة', description: 'مراجعة سير العمل المعني والبرنامج الحالي والقيود.' },
			{ title: 'اختيار الاتجاه', description: 'مقارنة إصلاح محدد أو ربط الأدوات أو تصميم جديد أو بناء مخصص.' },
			{ title: 'تحديد النطاق التالي', description: 'تحديد الأولويات وما يحتاج إلى هندسة أو تصميم أو تطوير إضافي.' },
		],
		journeyTitle: 'اعرف الخطوة التالية وما توافق عليه.',
		journeyDescription: 'لكل مرحلة نطاق متفق عليه. قد يحتاج الإصلاح المحدد إلى مسار أقصر، بينما تحتاج المنصة الكاملة إلى خطة أكثر تفصيلاً.',
		journey: [
			{ title: 'تدقيق المنصة', description: 'نفهم الحاجة ونتفق على عمق المراجعة ونحدد ما يستحق الاهتمام أولاً.' },
			{ title: 'المخطط والتصميم', description: 'نحدد المستخدمين وسير العمل وهندسة النظام والشاشات، ونتفق على المخرجات والتكلفة قبل بدء المرحلة.' },
			{ title: 'البناء والإطلاق', description: 'ننفذ على مراحل قابلة للمراجعة ونختبر المهام المتفق عليها ونجهز فريقك للتسليم.' },
			{ title: 'الرعاية والتحسين', description: 'نتفق على الدعم والتغييرات المستقبلية التي تحتاجها المنصة مع تطور عملك.' },
		],
		assuranceTitle: 'التفاصيل العملية جزء من الخطة.',
		assurances: [
			{ title: 'النطاق والمراحل', description: 'نحدد ما يشمله العمل وكيف تراجع التقدم وتأثير التغييرات على التكلفة والوقت.' },
			{ title: 'الوصول والبيانات', description: 'نحدد من يمكنه عرض السجلات أو تعديلها وما يحتاج إلى حماية أو نقل أو ربط.' },
			{ title: 'الملكية والتسليم', description: 'نتفق على الوصول إلى الكود وحسابات الاستضافة والتوثيق والمسؤوليات قبل التسليم.' },
			{ title: 'الدعم بعد الإطلاق', description: 'نوضح الدعم المستمر وتكاليف الخدمات الخارجية وآلية التحسينات المستقبلية.' },
		],
		proofLabel: 'مشروع قيد الاستخدام', internalLabel: 'قيد الاستخدام · عمليات Luxa الداخلية',
	},
} satisfies Record<Locale, BuyerJourneyCopy>;
