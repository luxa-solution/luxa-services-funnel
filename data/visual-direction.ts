import type { Locale } from '@/lib/locale';

export const visualDirection = {
	en: {
		hero: {
			title: 'Build the system your operations',
			accent: 'should already have.',
			description:
				'Bring the work, the people, and the information together. Luxa designs custom platforms around how your organisation actually runs.',
			note: 'Start with the problem. We’ll help you find the right next step.',
			workspace: 'Sales operations, connected.',
			school: 'Education, in one place.',
			proof: 'Actual Luxa-built interfaces. Explore the project context below.',
		},
		problem: {
			title: 'The work is connected.',
			accent: 'Your tools should be, too.',
			description:
				'When records, requests, and updates live in different places, your team becomes the connection between them.',
			before: 'The daily workaround',
			after: 'A clearer way to work',
			fragments: ['A spreadsheet', 'A message thread', 'Another manual update'],
			connected: ['One shared record', 'A visible owner', 'A clear next step'],
			note: 'An illustrative workflow, not a product screen.',
		},
		solutions: {
			title: 'A place for the work.',
			accent: 'A view of the whole.',
			description:
				'Learning platforms. Internal tools. Dashboards. Customer portals. Built around the tasks that matter to your team.',
			caption: 'Luxa’s own sales workspace · assigned leads and follow-up',
			link: 'Explore what we build',
		},
		industries: {
			title: 'Different organisations.',
			accent: 'Familiar friction.',
			description:
				'The details change. The need for connected, dependable software stays the same.',
			education: 'Education',
			educationProblem:
				'Enrolment here. Payments there. A whole school in between.',
			educationDescription:
				'Connect the records and everyday workflows that keep a learning organisation running.',
			educationVisual: 'Rawdah school management · actual product interface',
			healthcare: 'Healthcare training',
			healthcareProblem:
				'Training progress should be easy to find, not another chase.',
			healthcareDescription:
				'Bring learning, assessments, and completion records into a clear training journey.',
			healthcareFlow: ['Learning', 'Assessment', 'Completion'],
			concept: 'Illustrative training workflow',
			operations: 'Business operations',
			operationsProblem:
				'The next step shouldn’t disappear in a message thread.',
			operationsDescription:
				'Make ownership, approvals, and follow-up visible to the people doing the work.',
			founders: 'SaaS founders',
			foundersProblem: 'A good product needs a usable customer experience.',
			foundersDescription:
				'Turn the service behind your idea into clear accounts, portals, and product workflows.',
			explore: 'Explore this use case',
		},
		work: {
			title: 'Less promise.',
			accent: 'More product.',
			description:
				'A curated look at the systems, platforms, and digital experiences we’ve built. Find the work closest to yours.',
			browse: 'Browse work by category',
			result: 'projects shown',
			proof: 'Product evidence, with context.',
			all: 'Explore selected work',
			context: 'Explore the project',
			ongoing: 'Development ongoing · launch-page app preview',
			completed: 'Completed project · actual interface',
			placeholder: 'Product screenshot awaiting publication',
		},
		audit: {
			title: 'Before you build,',
			accent: 'get a clearer picture.',
			description:
				'A Platform Audit starts with a real task: where it slows down, what your tools already do well, and what would make the work easier.',
			steps: [
				{
					title: 'Bring the friction.',
					description:
						'A recurring task. A missed handoff. A tool your team works around. Start with what is getting in the way.',
				},
				{
					title: 'Trace the workflow.',
					description:
						'Walk through who handles the work, where information lives, and what happens next.',
				},
				{
					title: 'Choose what comes first.',
					description:
						'A process change, connected tools, or a custom platform. Discuss the smallest useful next step.',
				},
			],
			detail: 'What happens in a Platform Audit',
		},
		closing: { title: 'Make room for', accent: 'better ways of working.' },
	},
	ar: {
		hero: {
			title: 'ابنِ النظام الذي',
			accent: 'تحتاجه عملياتك.',
			description:
				'اجمع العمل والأشخاص والمعلومات في مكان واحد. تصمم Luxa منصات مخصصة لطريقة عمل مؤسستك الفعلية.',
			note: 'ابدأ بالمشكلة. نساعدك على تحديد الخطوة التالية المناسبة.',
			workspace: 'عمليات مبيعات مترابطة.',
			school: 'التعليم في مكان واحد.',
			proof: 'واجهات فعلية بنتها Luxa. استكشف تفاصيل المشاريع أدناه.',
		},
		problem: {
			title: 'عملك مترابط.',
			accent: 'وأدواتك ينبغي أن تكون كذلك.',
			description:
				'عندما تتوزع السجلات والطلبات والتحديثات في أماكن مختلفة، يصبح فريقك حلقة الوصل بينها.',
			before: 'الحل اليومي المؤقت',
			after: 'طريقة أوضح للعمل',
			fragments: ['جدول بيانات', 'سلسلة رسائل', 'تحديث يدوي آخر'],
			connected: ['سجل مشترك', 'مسؤول واضح', 'خطوة تالية محددة'],
			note: 'تصور توضيحي لسير العمل، وليس واجهة منتج.',
		},
		solutions: {
			title: 'مكان يجمع العمل.',
			accent: 'ورؤية للصورة كاملة.',
			description:
				'منصات تعلّم وأدوات داخلية ولوحات بيانات وبوابات للعملاء. تُبنى حول المهام المهمة لفريقك.',
			caption: 'نظام المبيعات الداخلي لـ Luxa · توزيع العملاء والمتابعة',
			link: 'استكشف ما نبنيه',
		},
		industries: {
			title: 'مؤسسات مختلفة.',
			accent: 'وتحديات مألوفة.',
			description: 'تتغير التفاصيل، وتبقى الحاجة إلى برمجيات موثوقة ومترابطة.',
			education: 'التعليم',
			educationProblem: 'التسجيل هنا، والمدفوعات هناك، والمدرسة بينهما.',
			educationDescription:
				'اربط السجلات والمهام اليومية التي تساعد المؤسسة التعليمية على العمل.',
			educationVisual: 'نظام إدارة مدرسة روضة · واجهة منتج فعلية',
			healthcare: 'التدريب الصحي',
			healthcareProblem:
				'تقدم التدريب ينبغي أن يكون واضحاً، لا مهمة بحث جديدة.',
			healthcareDescription:
				'اجمع التعلّم والتقييم وسجلات الإكمال في رحلة تدريب واضحة.',
			healthcareFlow: ['التعلّم', 'التقييم', 'الإكمال'],
			concept: 'سير تدريب توضيحي',
			operations: 'عمليات الأعمال',
			operationsProblem: 'لا ينبغي أن تضيع الخطوة التالية في سلسلة رسائل.',
			operationsDescription:
				'اجعل المسؤوليات والموافقات والمتابعة واضحة لمن ينفذون العمل.',
			founders: 'مؤسسو البرمجيات',
			foundersProblem: 'المنتج الجيد يحتاج إلى تجربة عميل سهلة.',
			foundersDescription:
				'حوّل الخدمة وراء فكرتك إلى حسابات وبوابات ومسارات منتج واضحة.',
			explore: 'استكشف هذا الاستخدام',
		},
		work: {
			title: 'أقل وعوداً.',
			accent: 'أكثر منتجات.',
			description:
				'مختارات من الأنظمة والمنصات والتجارب الرقمية التي بنيناها. اكتشف العمل الأقرب إلى احتياجاتك.',
			browse: 'تصفح الأعمال حسب الفئة',
			result: 'مشاريع معروضة',
			proof: 'واجهات المنتجات مع سياق العمل.',
			all: 'استكشف الأعمال المختارة',
			context: 'استكشف المشروع',
			ongoing: 'التطوير مستمر · معاينة التطبيق في صفحة الإطلاق',
			completed: 'مشروع مكتمل · واجهة فعلية',
			placeholder: 'لقطة المنتج بانتظار النشر',
		},
		audit: {
			title: 'قبل البناء،',
			accent: 'كوّن صورة أوضح.',
			description:
				'تبدأ مراجعة المنصة بمهمة حقيقية: أين تتعطل، وما الذي تؤديه أدواتك جيداً، وما الذي يجعل العمل أسهل.',
			steps: [
				{
					title: 'شارك التحدي.',
					description:
						'مهمة متكررة أو تسليم ضائع أو أداة يلتف حولها فريقك. ابدأ بما يعيق العمل.',
				},
				{
					title: 'تتبع سير العمل.',
					description:
						'ناقش من يتولى المهمة وأين توجد المعلومات وماذا يحدث بعد ذلك.',
				},
				{
					title: 'اختر نقطة البداية.',
					description:
						'تغيير إجراء أو ربط أدوات أو منصة مخصصة. ناقش أصغر خطوة مفيدة.',
				},
			],
			detail: 'ماذا يحدث في مراجعة المنصة',
		},
		closing: { title: 'افتح المجال', accent: 'لطرق عمل أفضل.' },
	},
} satisfies Record<Locale, unknown>;
