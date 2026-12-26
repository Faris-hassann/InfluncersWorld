import type { Faq } from './faqs';

/**
 * Copy for /how-to-become-an-influencer/, the landing page for the influencer
 * course. Dates, duration, price and certificates are not published here
 * because the team confirms them with each applicant.
 */
type Text = { en: string; ar: string };
type Card = { titleEn: string; titleAr: string; textEn: string; textAr: string };

export const courseHero = {
  badge: { en: 'Influencer Course', ar: 'دورة إعداد المؤثرين' },
  title: { en: 'How to Become an Influencer', ar: 'كيف تصبح مؤثرًا؟' },
  intro: {
    en: 'Learn influence as a profession. Follow the steps below, then apply for influencer training at the Influencer Planet Educational Hub.',
    ar: 'تعلّم التأثير كمهنة. اتبع الخطوات التالية، ثم قدّم للتدريب في المركز التعليمي لكوكب المؤثرين.',
  },
} as const;

/** Every point restates something already published on the site. */
export const courseDifferences: readonly Card[] = [
  {
    titleEn: 'Built on research and books',
    titleAr: 'قائم على أبحاث وكتب',
    textEn: 'The platform was founded by Dr. Germien Amer, who holds a PhD in Mass Communication and has published seven books, most of them on influencers and digital media.',
    textAr: 'أسست المنصة د. جرمين عامر، الحاصلة على دكتوراه في الإعلام والاتصال الجماهيري، ولها سبعة كتب منشورة يتناول معظمها المؤثرين والإعلام الرقمي.',
  },
  {
    titleEn: 'Ethics are part of the skill',
    titleAr: 'الأخلاقيات جزء من المهارة',
    textEn: 'You learn disclosure, credibility and responsibility to your audience alongside content, guided by our proposed Code of Conduct.',
    textAr: 'تتعلم الإفصاح والمصداقية والمسؤولية تجاه الجمهور إلى جانب صناعة المحتوى، وفق ميثاق الشرف المقترح.',
  },
  {
    titleEn: 'No minimum follower count',
    titleAr: 'لا حد أدنى للمتابعين',
    textEn: 'Beginners are welcome. We look at knowledge, credibility and skills before numbers.',
    textAr: 'نرحب بالمبتدئين، ونهتم بالمعرفة والمصداقية والمهارات قبل الأرقام.',
  },
  {
    titleEn: 'A hub, not a single lesson',
    titleAr: 'مركز متكامل وليس درسًا واحدًا',
    textEn: 'Training connects to four more hubs for knowledge, consultation, talent development and community.',
    textAr: 'يتصل التدريب بأربعة مراكز أخرى للمعرفة والاستشارات وتنمية المواهب والمجتمع.',
  },
];

export const courseSteps: readonly (Card & { href: string; linkEn: string; linkAr: string })[] = [
  {
    titleEn: 'Choose a subject you know',
    titleAr: 'اختر مجالًا تعرفه',
    textEn: 'Pick one field you understand and can keep talking about. Write down who it helps and what they will learn from you.',
    textAr: 'اختر مجالًا واحدًا تفهمه وتستطيع الاستمرار في الحديث عنه، وحدد من يستفيد منه وماذا سيتعلم منك.',
    href: '/articles/',
    linkEn: 'Read articles on influence',
    linkAr: 'اقرأ مقالات عن التأثير',
  },
  {
    titleEn: 'Define your personal brand',
    titleAr: 'حدد علامتك الشخصية',
    textEn: 'Decide what you want to be known for. Use the same name, photo and short description on every account.',
    textAr: 'قرر بماذا تريد أن يعرفك الناس، واستخدم الاسم والصورة والوصف المختصر نفسها في جميع حساباتك.',
    href: '/consultation-hub/',
    linkEn: 'Get branding advice',
    linkAr: 'اطلب استشارة في العلامة الشخصية',
  },
  {
    titleEn: 'Start with one platform',
    titleAr: 'ابدأ بمنصة واحدة',
    textEn: 'Go where your audience already spends time and learn that platform well before you add another.',
    textAr: 'اذهب إلى المنصة التي يوجد عليها جمهورك، وأتقنها قبل إضافة منصة أخرى.',
    href: '/knowledge-hub/',
    linkEn: 'Explore the Knowledge Hub',
    linkAr: 'تصفح مركز المعرفة',
  },
  {
    titleEn: 'Plan and publish regularly',
    titleAr: 'خطط وانشر بانتظام',
    textEn: 'Choose a few recurring topics and a pace you can keep. Check your facts before you publish.',
    textAr: 'اختر موضوعات متكررة ووتيرة نشر تستطيع الالتزام بها، وتحقق من المعلومات قبل نشرها.',
    href: '/educational-hub/',
    linkEn: 'Build the skills',
    linkAr: 'طوّر مهاراتك',
  },
  {
    titleEn: 'Earn trust before reach',
    titleAr: 'اكسب الثقة قبل الانتشار',
    textEn: 'Answer your audience, correct mistakes openly and label paid content clearly. Never buy followers or engagement.',
    textAr: 'تفاعل مع جمهورك، وصحح أخطاءك بوضوح، وأفصح عن المحتوى المدفوع، ولا تشترِ متابعين أو تفاعلًا.',
    href: '/code-of-conduct/',
    linkEn: 'Read the Code of Conduct',
    linkAr: 'اقرأ ميثاق الشرف',
  },
  {
    titleEn: 'Work with brands professionally',
    titleAr: 'تعاون مع العلامات التجارية باحتراف',
    textEn: 'Before you accept an offer, agree the scope, payment, usage rights and disclosure in writing.',
    textAr: 'قبل قبول أي عرض، اتفق كتابةً على نطاق العمل والمقابل المالي وحقوق الاستخدام والإفصاح.',
    href: '/collaboration-agreement/',
    linkEn: 'See the model agreement',
    linkAr: 'اطلع على نموذج العقد',
  },
  {
    titleEn: 'Keep learning',
    titleAr: 'واصل التعلم',
    textEn: 'Platforms, rules and audiences change. Review your results and follow industry news.',
    textAr: 'تتغير المنصات والقواعد والجمهور باستمرار. راجع نتائجك وتابع أخبار الصناعة.',
    href: '/knowledge-hub/industry-briefing/',
    linkEn: 'Read the industry briefing',
    linkAr: 'اقرأ ملف الصناعة',
  },
];

/** The training areas named in the public FAQ (src/content/faqs.ts). */
export const courseTopics: readonly Text[] = [
  { en: 'Personal branding', ar: 'بناء العلامة الشخصية' },
  { en: 'Digital communication', ar: 'الاتصال الرقمي' },
  { en: 'Influencer marketing', ar: 'التسويق عبر المؤثرين' },
  { en: 'Media ethics', ar: 'أخلاقيات الإعلام' },
  { en: 'Emerging technologies', ar: 'التقنيات الناشئة' },
];

export const courseFaqs: readonly Faq[] = [
  {
    qEn: 'Does Influencer Planet offer an influencer course?',
    qAr: 'هل يقدم كوكب المؤثرين دورة لإعداد المؤثرين؟',
    aEn: 'Yes. Influencer training runs through the Educational Hub. Send the short application and our team will contact you to understand your level and tell you which training suits you.',
    aAr: 'نعم. يُقدَّم تدريب المؤثرين من خلال المركز التعليمي. أرسل الطلب المختصر وسيتواصل معك فريقنا للتعرف على مستواك وترشيح التدريب المناسب لك.',
  },
  {
    qEn: 'Can I become an influencer with no followers?',
    qAr: 'هل يمكنني أن أصبح مؤثرًا دون متابعين؟',
    aEn: 'You can start with none. Influencer Planet has no minimum follower requirement, and creators at the start of their journey can apply.',
    aAr: 'يمكنك البدء من الصفر. لا يشترط كوكب المؤثرين حدًا أدنى لعدد المتابعين، ويمكن لصناع المحتوى في بداية رحلتهم التقديم.',
  },
  {
    qEn: 'How much does the influencer training cost?',
    qAr: 'كم تبلغ تكلفة تدريب المؤثرين؟',
    aEn: 'Applying does not commit you to anything. Our team tells you about any fee before you decide. Influencer membership is separate and is free for the first year.',
    aAr: 'لا يترتب على تقديم الطلب أي التزام، وسيوضح لك فريقنا أي رسوم قبل أن تقرر. أما عضوية المؤثرين فهي منفصلة ومجانية خلال السنة الأولى.',
  },
  {
    qEn: 'Will the course make me famous or guarantee brand deals?',
    qAr: 'هل تضمن الدورة الشهرة أو التعاون مع العلامات التجارية؟',
    aEn: 'No. Training builds your skills and professionalism. Results depend on your work, your audience and each brand’s own choice.',
    aAr: 'لا. يطور التدريب مهاراتك واحترافيتك، أما النتائج فتعتمد على عملك وجمهورك واختيار كل علامة تجارية.',
  },
];
