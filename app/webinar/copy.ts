import type { Locale } from "../../lib/locale";

const en = {
  metaTitle: "Free Live Webinar: The Marketing Secret of Winning Brands | Luxa",
  title: "Uncovering the Marketing Secret of Winning Brands",
  description:
    "A free live session with Ibrahim Abdulmalik on why customers choose one brand over another. Friday 15 January, 8:30 PM (WAT), on Telegram.",
  homeLabel: "Luxa Digital Solutions home",
  register: "Register",
  registerFree: "Register free",
  badge: "Free live webinar",
  day: "Fri, Jan 15, 2027",
  time: "8:30 PM WAT",
  outline: "Session outline",
  faq: "Questions and answers",
  heading: { before: "Uncovering the ", accent: "marketing secret", after: " of winning brands" },
  lead: "Ibrahim Abdulmalik shows you why customers choose one brand over another.",
  imageAlt: "Studio microphone with a Luxa band",
  countdown: {
    startsIn: "Starts in",
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds",
    live: "We are live. Open Telegram",
    ended: "This session has ended",
  },
  shops: {
    label: "Try the exercise",
    heading: "Two shops sell the same bag. Which one gets your order?",
    choose: "Select a reply.",
    a: { name: "Shop A", price: "$18", speed: "Replied the next day", reply: "Available." },
    b: {
      name: "Shop B",
      price: "$19",
      speed: "Replied in five minutes",
      reply:
        "Good afternoon. Yes, we have it in black and brown. Here is a clear photo. If you order now, it reaches you tomorrow before noon.",
    },
    none: "An example with made-up prices. Your answer stays on this page.",
    pickedA: "Price matters. Now imagine you needed the bag tomorrow. Would you still be waiting for that reply?",
    pickedB:
      "It was the same bag, and it cost more. Shop B answered your worries before you had to ask. That is what we will teach.",
  },
  lessonsHeading: "What you will do in 45 minutes",
  lessons: [
    { title: "See what people really buy", text: "Say what your product does for people, in words a customer would use." },
    {
      title: "Learn how to know your customer",
      text: "Three ways to find out what worries them, using people and chats you already have.",
    },
    {
      title: "Check your page for trust",
      text: "Open your own page during the session and check five things a stranger looks for.",
    },
    {
      title: "Ask your question",
      text: "Bring one real problem from your business. The last part is for your questions.",
    },
  ],
  speakerLabel: "Your speaker",
  speakerName: "Ibrahim Abdulmalik",
  speakerBio:
    "Marketing Strategist at Luxa Digital Solutions. He put this session together after seeing the same struggle again and again: owners with good products who find it hard to attract customers and sell consistently.",
  questionsHeading: "Before you register",
  questions: [
    {
      question: "Who is it for?",
      answer:
        "Anyone who sells a product or a service, from a home business to a school or a company with staff. You do not need to know marketing.",
    },
    {
      question: "Where can I join?",
      answer: "On our Telegram channel, t.me/luxasolutions. You need the Telegram app and an account.",
    },
    {
      question: "Is it really free?",
      answer:
        "Yes, there is nothing to pay. Near the end, Ibrahim will mention our free Platform Audit for people who want help. The teaching comes first, and you can use it without us.",
    },
    { question: "What should I bring?", answer: "Your phone, your business page and one question." },
  ],
  closing: { day: "Friday 15 January,", time: "8:30 PM", note: "Free, live on Telegram. West Africa Time." },
  footer: { place: "Luxa Digital Solutions, Ilorin", links: "Luxa links" },
  form: {
    title: "Reserve your spot",
    channel: "Live on Telegram",
    duration: "45 minutes",
    name: "Your name",
    email: "Email address",
    optional: "(Optional)",
    sending: "Registering…",
    privacy: "Marketing emails require your consent.",
    nameHint: "Full name",
    details: "Add company details",
    company: "Company name",
    role: "Role",
    selectRole: "Select role",
    roles: { owner: "Owner or founder", manager: "Manager", team_member: "Team member", self_employed: "Self-employed", student: "Student", other: "Other" },
    retryBefore: "Try again, or ",
    retryLink: "join on Telegram directly",
    retryAfter: ".",
  },
  done: {
    heading: "You are registered. One step left.",
    text: "The session is on our Telegram channel. Join now so that you are already there when it starts.",
    calendar: "Add to calendar",
    invite: "Invite someone",
    calendarDetails: "Live on Telegram:",
    inviteText:
      "I am joining this free live session on why customers choose one brand over another. Friday 15 January, 8:30 PM (WAT):",
  },
  ended: { heading: "This session has ended.", text: "Join our Telegram channel to hear about the next one." },
  joinTelegram: "Join the Telegram channel",
  errors: {
    invalid: "Please try again.",
    company: "Check your company details.",
    name: "Please write your name.",
    email: "Please check your email address.",
    ended: "This session has ended.",
    unsaved: "We could not save your registration.",
    rateLimited: "Too many registration attempts. Try again in 10 minutes.",
    offline: "Your connection dropped, so we did not get your details.",
  },
};

export type WebinarCopy = typeof en;

const ar: WebinarCopy = {
  metaTitle: "ندوة مباشرة مجانية: السر التسويقي للعلامات الناجحة | Luxa",
  title: "اكتشف السر التسويقي للعلامات الناجحة",
  description:
    "جلسة مباشرة مجانية مع إبراهيم عبد الملك عن سبب اختيار العملاء علامة دون أخرى. الجمعة 15 يناير، 8:30 مساءً بتوقيت غرب أفريقيا، على تيليجرام.",
  homeLabel: "الصفحة الرئيسية لشركة Luxa Digital Solutions",
  register: "سجّل",
  registerFree: "سجّل مجاناً",
  badge: "ندوة مباشرة مجانية",
  day: "الجمعة 15 يناير 2027",
  time: "8:30 مساءً بتوقيت غرب أفريقيا",
  outline: "محاور الندوة",
  faq: "أسئلة وأجوبة",
  heading: { before: "اكتشف ", accent: "السر التسويقي", after: " للعلامات الناجحة" },
  lead: "اكتشف مع إبراهيم عبد الملك لماذا يختار العملاء علامة تجارية دون أخرى.",
  imageAlt: "ميكروفون استوديو عليه شريط يحمل اسم Luxa",
  countdown: {
    startsIn: "تبدأ بعد",
    days: "يوم",
    hours: "ساعة",
    minutes: "دقيقة",
    seconds: "ثانية",
    live: "نحن على الهواء الآن. افتح تيليجرام",
    ended: "انتهت هذه الجلسة",
  },
  shops: {
    label: "جرّب التمرين",
    heading: "راسلت متجرين بشأن الحقيبة نفسها. أيهما ستشتري منه؟",
    choose: "اختر واحداً.",
    a: { name: "المتجر أ", price: "$18", speed: "ردّ في اليوم التالي", reply: "متوفرة." },
    b: {
      name: "المتجر ب",
      price: "$19",
      speed: "ردّ خلال خمس دقائق",
      reply: "مساء الخير. نعم، لدينا منها الأسود والبني. هذه صورة واضحة. إذا طلبت الآن، تصلك غداً قبل الظهر.",
    },
    none: "مثال بأسعار افتراضية. تبقى إجابتك في هذه الصفحة.",
    pickedA: "السعر مهم. لكن تخيل أنك تحتاج الحقيبة غداً. هل ستظل تنتظر ذلك الرد؟",
    pickedB: "الحقيبة نفسها، وبسعر أعلى. لكن المتجر ب أجاب عن مخاوفك قبل أن تسأل. وهذا ما سنعلّمه.",
  },
  lessonsHeading: "ماذا ستفعل خلال 45 دقيقة",
  lessons: [
    { title: "اعرف ما يشتريه الناس حقاً", text: "عبّر عما يقدمه منتجك للناس بكلمات يستخدمها العميل نفسه." },
    {
      title: "تعلّم كيف تفهم عميلك",
      text: "ثلاث طرق لمعرفة ما يقلقه، بالاستفادة من أشخاص تعرفهم ومحادثات لديك بالفعل.",
    },
    { title: "افحص صفحتك من ناحية الثقة", text: "افتح صفحتك أثناء الجلسة وراجع خمسة أشياء يبحث عنها من لا يعرفك." },
    { title: "اطرح سؤالك", text: "أحضر مشكلة حقيقية واحدة من عملك. الجزء الأخير مخصص لأسئلتك." },
  ],
  speakerLabel: "المتحدث",
  speakerName: "إبراهيم عبد الملك",
  speakerBio:
    "خبير استراتيجيات التسويق في Luxa Digital Solutions. أعدّ هذه الجلسة بعد أن رأى المشكلة نفسها تتكرر: أصحاب أعمال لديهم منتجات جيدة، لكنهم يجدون صعوبة في جذب العملاء والبيع بانتظام.",
  questionsHeading: "قبل أن تسجّل",
  questions: [
    {
      question: "لمن هذه الجلسة؟",
      answer: "لكل من يبيع منتجاً أو خدمة، من المشروع المنزلي إلى المدرسة أو الشركة التي لديها موظفون. لا تحتاج إلى معرفة سابقة بالتسويق.",
    },
    {
      question: "أين تُعقد؟",
      answer: "على قناتنا في تيليجرام: t.me/luxasolutions. تحتاج إلى تطبيق تيليجرام وحساب فيه.",
    },
    {
      question: "هل هي مجانية فعلاً؟",
      answer:
        "نعم، لن تدفع شيئاً. قرب نهاية الجلسة، سيذكر إبراهيم خدمة تدقيق المنصة المجانية لمن يريد المساعدة. التعليم أولاً، ويمكنك تطبيقه من دوننا.",
    },
    { question: "ماذا أُحضر معي؟", answer: "هاتفك وصفحة عملك وسؤالاً واحداً." },
  ],
  closing: { day: "الجمعة 15 يناير،", time: "8:30 مساءً", note: "مجاناً ومباشرة على تيليجرام. بتوقيت غرب أفريقيا." },
  footer: { place: "Luxa Digital Solutions، إيلورين", links: "روابط Luxa" },
  form: {
    title: "احجز مقعدك",
    channel: "مباشر على تيليجرام",
    duration: "٤٥ دقيقة",
    name: "اسمك",
    email: "البريد الإلكتروني",
    optional: "(اختياري)",
    sending: "جارٍ التسجيل…",
    privacy: "لن نرسل رسائل تسويقية إلا بموافقتك.",
    nameHint: "الاسم الكامل",
    details: "أضف بيانات الشركة",
    company: "اسم الشركة",
    role: "الدور الوظيفي",
    selectRole: "اختر الدور",
    roles: { owner: "مالك أو مؤسس", manager: "مدير", team_member: "عضو في الفريق", self_employed: "أعمل لحسابي", student: "طالب", other: "أخرى" },
    retryBefore: "حاول مرة أخرى، أو ",
    retryLink: "انضم مباشرة على تيليجرام",
    retryAfter: ".",
  },
  done: {
    heading: "تم تسجيلك. بقيت خطوة واحدة.",
    text: "تُعقد الجلسة على قناتنا في تيليجرام. انضم الآن لتكون حاضراً عند بدايتها.",
    calendar: "أضف إلى التقويم",
    invite: "ادعُ شخصاً",
    calendarDetails: "مباشرة على تيليجرام:",
    inviteText:
      "سأحضر هذه الجلسة المباشرة المجانية عن سبب اختيار العملاء علامة دون أخرى. الجمعة 15 يناير، 8:30 مساءً بتوقيت غرب أفريقيا:",
  },
  ended: { heading: "انتهت هذه الجلسة.", text: "انضم إلى قناتنا في تيليجرام لتعرف موعد الجلسة القادمة." },
  joinTelegram: "انضم إلى قناة تيليجرام",
  errors: {
    invalid: "يرجى المحاولة مرة أخرى.",
    company: "تحقق من بيانات الشركة.",
    name: "يرجى كتابة اسمك.",
    email: "يرجى التحقق من بريدك الإلكتروني.",
    ended: "انتهت هذه الجلسة.",
    unsaved: "لم نتمكن من حفظ تسجيلك.",
    rateLimited: "محاولات التسجيل كثيرة. يرجى المحاولة مرة أخرى بعد 10 دقائق.",
    offline: "انقطع اتصالك، فلم تصلنا بياناتك.",
  },
};

export const webinarCopy: Record<Locale, WebinarCopy> = { en, ar };
