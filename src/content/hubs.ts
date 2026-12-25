/** Copy for the hub pages. Shared hub names, images and descriptions live in services.ts. */
export type Text = { en: string; ar: string };

export type HubId = 'educational-hub' | 'knowledge-hub' | 'consultation-hub' | 'stardom-hub' | 'community-hub';

export const hubIds: readonly HubId[] = ['educational-hub', 'knowledge-hub', 'consultation-hub', 'stardom-hub', 'community-hub'];

/** Page headlines. A hub without one uses its own name as the headline. */
export const hubHeadlines: Partial<Record<HubId, Text & { introEn?: string; introAr?: string }>> = {
  'knowledge-hub': { en: 'Learn the Skills Behind Meaningful Influence.', ar: 'تعلّم المهارات التي تصنع تأثيرًا' },
  'consultation-hub': {
    en: 'Turn Your Influence into an Advantage Strategy.',
    ar: 'حوّل تأثيرك إلى استثمار مهني استراتيجي.',
  },
  'stardom-hub': { en: 'Discover Your Talent. Build Your Personal Brand.', ar: 'اكتشف موهبتك.. وابنِ علامتك الشخصية', introEn: 'Apply to be considered for branding, media visibility and development support.', introAr: 'قدّم طلبك للحصول على دعم في بناء العلامة الشخصية والظهور الإعلامي وتنمية الموهبة.' },
  'community-hub': { en: 'Connect. Collaborate. Create Impact.', ar: 'تواصل وتعاون معنا.. واصنع تأثيرًا', introEn: 'Meet creators, experts, media professionals and brands through events and shared initiatives.', introAr: 'التقِ بصناع المحتوى والخبراء والإعلاميين والعلامات التجارية من خلال الفعاليات والمبادرات المشتركة.' },
};

/**
 * Hub application forms. `source` is stored with the application so the team
 * can tell which hub it came from (dashboard column "Applied through").
 */
export const hubForms: Record<
  HubId,
  { source: string; buttonEn: string; buttonAr: string; titleEn: string; titleAr: string; introEn: string; introAr: string }
> = {
  'educational-hub': {
    source: 'Educational Hub',
    buttonEn: 'Apply for Training',
    buttonAr: 'قدّم للتدريب',
    titleEn: 'Apply for training',
    titleAr: 'قدّم طلبك للتدريب',
    introEn: 'Leave your contact details. Our team will contact you to understand your level and tell you which training suits you.',
    introAr: 'اترك بيانات التواصل، وسيتواصل معك فريقنا للتعرف على مستواك وترشيح التدريب المناسب لك.',
  },
  'knowledge-hub': {
    source: 'Knowledge Hub',
    buttonEn: 'Join the Knowledge Hub',
    buttonAr: 'انضم إلى مركز المعرفة',
    titleEn: 'Join the Knowledge Hub',
    titleAr: 'انضم إلى مركز المعرفة',
    introEn: 'Leave your contact details. Our team will contact you about learning opportunities, publications and ways to contribute.',
    introAr: 'اترك بيانات التواصل، وسيتواصل معك فريقنا بشأن فرص التعلم والإصدارات وطرق المساهمة.',
  },
  'consultation-hub': {
    source: 'Consultation Hub',
    buttonEn: 'Request a Consultation',
    buttonAr: 'اطلب استشارة',
    titleEn: 'Request a consultation',
    titleAr: 'اطلب استشارة',
    introEn: 'Choose what you need help with and how you prefer to talk. Our team will reply to confirm the scope, the fee and the time.',
    introAr: 'اختر المجال الذي تحتاج المشورة فيه وطريقة التواصل التي تفضلها، وسيرد عليك فريقنا لتأكيد نطاق الاستشارة ورسومها وموعدها.',
  },
  'stardom-hub': {
    source: 'Stardom Hub',
    buttonEn: 'Apply as a Talent',
    buttonAr: 'قدّم كموهبة',
    titleEn: 'Talent application',
    titleAr: 'طلب تقديم المواهب',
    introEn: 'Leave your contact details. If your application moves forward, our team will ask you for your account links and samples of your work.',
    introAr: 'اترك بيانات التواصل، وإذا انتقل طلبك إلى المرحلة التالية سيطلب منك فريقنا روابط حساباتك ونماذج من أعمالك.',
  },
  'community-hub': {
    source: 'Community Hub',
    buttonEn: 'Join the Community',
    buttonAr: 'انضم إلى المجتمع',
    titleEn: 'Join the community',
    titleAr: 'انضم إلى المجتمع',
    introEn: 'Leave your contact details. Our team will contact you about upcoming activities, networking and shared initiatives.',
    introAr: 'اترك بيانات التواصل، وسيتواصل معك فريقنا بشأن الأنشطة القادمة وفرص التشبيك والمبادرات المشتركة.',
  },
};

export type ConsultationCategory = {
  id: string;
  titleEn: string;
  titleAr: string;
  scope: Text;
  audience: Text;
  deliverables: readonly Text[];
  format: Text;
};

export const consultationCategories: readonly ConsultationCategory[] = [
  {
    id: 'personal-branding',
    titleEn: 'Personal Branding',
    titleAr: 'بناء العلامة الشخصية',
    scope: {
      en: 'Defining who you are as a creator, what you want to be known for, and how your accounts and media presence show it.',
      ar: 'تحديد هويتك كصانع محتوى، وما تريد أن تُعرف به، وكيف تعكسه حساباتك وحضورك الإعلامي.',
    },
    audience: {
      en: 'New creators choosing a direction, and established creators who want a clearer image.',
      ar: 'صناع المحتوى الجدد الباحثون عن اتجاه واضح، والمؤثرون الراغبون في صورة مهنية أكثر وضوحاً.',
    },
    deliverables: [
      { en: 'Review of your current profiles', ar: 'مراجعة حساباتك الحالية' },
      { en: 'Written positioning and key messages', ar: 'تحديد مكتوب لمكانتك ورسائلك الأساسية' },
      { en: 'List of recommended improvements', ar: 'قائمة بالتحسينات المقترحة' },
    ],
    format: { en: 'One-to-one session with written notes', ar: 'جلسة فردية مع ملاحظات مكتوبة' },
  },
  {
    id: 'content-strategy',
    titleEn: 'Content Strategy',
    titleAr: 'استراتيجية المحتوى',
    scope: {
      en: 'Planning what you publish, for whom and why: topics, formats, tone of voice and how to read your results.',
      ar: 'تخطيط ما تنشره ولمن ولماذا: الموضوعات والقوالب ونبرة المحتوى وطريقة قراءة النتائج.',
    },
    audience: {
      en: 'Creators who publish without a plan, or whose audience has stopped growing or responding.',
      ar: 'صناع المحتوى الذين ينشرون دون خطة، أو توقف نمو جمهورهم أو تفاعله.',
    },
    deliverables: [
      { en: 'Review of your recent content', ar: 'مراجعة محتواك الأخير' },
      { en: 'Content themes and formats that suit you', ar: 'محاور وقوالب محتوى تناسبك' },
      { en: 'Outline for a publishing plan', ar: 'إطار لخطة النشر' },
    ],
    format: { en: 'One-to-one session with a written outline', ar: 'جلسة فردية مع إطار مكتوب' },
  },
  {
    id: 'career-development',
    titleEn: 'Influencer Career Development',
    titleAr: 'تطوير المسار المهني للمؤثر',
    scope: {
      en: 'Treating influence as a profession: your goals, the skills you still need, and the next realistic steps.',
      ar: 'التعامل مع التأثير كمهنة: أهدافك، والمهارات التي تحتاجها، والخطوات الواقعية التالية.',
    },
    audience: {
      en: 'Creators moving from hobby to profession, or thinking about a new direction.',
      ar: 'صناع المحتوى المنتقلون من الهواية إلى الاحتراف، أو الراغبون في تغيير اتجاههم.',
    },
    deliverables: [
      { en: 'Assessment of strengths and skill gaps', ar: 'تقييم نقاط القوة والمهارات المطلوبة' },
      { en: 'Written career roadmap', ar: 'خارطة طريق مهنية مكتوبة' },
      { en: 'Suggested training and reading', ar: 'ترشيحات للتدريب والقراءة' },
    ],
    format: { en: 'One-to-one session with a written roadmap', ar: 'جلسة فردية مع خارطة طريق مكتوبة' },
  },
  {
    id: 'brand-collaboration',
    titleEn: 'Brand Collaboration and Negotiation',
    titleAr: 'التعاون مع العلامات التجارية والتفاوض',
    scope: {
      en: 'Preparing for a brand deal: assessing the offer, scope of work, usage rights, disclosure and negotiation points.',
      ar: 'الاستعداد للتعاون التجاري: تقييم العرض ونطاق العمل وحقوق الاستخدام والإفصاح ونقاط التفاوض.',
    },
    audience: {
      en: 'Creators who have received an offer, or want to approach brands professionally.',
      ar: 'صناع المحتوى الذين تلقوا عرضاً، أو يرغبون في التواصل مع العلامات التجارية باحتراف.',
    },
    deliverables: [
      { en: 'Points to clarify before you accept', ar: 'النقاط الواجب توضيحها قبل القبول' },
      { en: 'Negotiation checklist', ar: 'قائمة مراجعة للتفاوض' },
      { en: 'Guidance on the model collaboration agreement', ar: 'إرشاد حول نموذج عقد التعاون' },
    ],
    format: { en: 'One-to-one session with a written checklist', ar: 'جلسة فردية مع قائمة مراجعة مكتوبة' },
  },
  {
    id: 'ethics-reputation',
    titleEn: 'Professional Ethics and Digital Reputation',
    titleAr: 'أخلاقيات المهنة والسمعة الرقمية',
    scope: {
      en: 'Publishing responsibly and protecting your name: disclosure, privacy, sensitive topics and responding to criticism.',
      ar: 'النشر بمسؤولية وحماية اسمك: الإفصاح والخصوصية والموضوعات الحساسة والتعامل مع النقد.',
    },
    audience: {
      en: 'Creators who work with sensitive topics or young audiences, or who are facing a reputation problem.',
      ar: 'صناع المحتوى الذين يتناولون موضوعات حساسة أو يخاطبون جمهوراً صغير السن، أو يواجهون أزمة سمعة.',
    },
    deliverables: [
      { en: 'Review against the Code of Conduct', ar: 'مراجعة وفق ميثاق الشرف' },
      { en: 'List of risks to address first', ar: 'قائمة بالمخاطر ذات الأولوية' },
      { en: 'Suggested wording and next steps', ar: 'صياغات مقترحة وخطوات تالية' },
    ],
    format: { en: 'Confidential one-to-one session with written notes', ar: 'جلسة فردية سرية مع ملاحظات مكتوبة' },
  },
];

export const consultationSteps: readonly Text[] = [
  { en: 'Send the form with the category you need.', ar: 'أرسل النموذج مع تحديد نوع الاستشارة.' },
  { en: 'We reply to understand your case and confirm the scope.', ar: 'نتواصل معك لفهم حالتك وتأكيد نطاق الاستشارة.' },
  { en: 'You receive the fee and a proposed time before you commit.', ar: 'نرسل لك الرسوم والموعد المقترح قبل أي التزام.' },
];

export const consultationFormats: readonly Text[] = [
  { en: 'Video call', ar: 'مكالمة فيديو' },
  { en: 'Phone call', ar: 'مكالمة هاتفية' },
  { en: 'Written advice by email', ar: 'رد مكتوب عبر البريد الإلكتروني' },
];

export const consultationLanguages: readonly Text[] = [
  { en: 'Arabic', ar: 'العربية' },
  { en: 'English', ar: 'الإنجليزية' },
];

export const talentCriteria: readonly { titleEn: string; titleAr: string; textEn: string; textAr: string }[] = [
  {
    titleEn: 'A real talent or message',
    titleAr: 'موهبة أو رسالة حقيقية',
    textEn: 'You do something well, or you have something useful to say.',
    textAr: 'تتقن شيئاً بالفعل، أو لديك ما يفيد الجمهور.',
  },
  {
    titleEn: 'Original content',
    titleAr: 'محتوى أصيل',
    textEn: 'Your work is your own, with a voice and style people can recognize.',
    textAr: 'أعمالك من إنتاجك، ولها صوت وأسلوب يميزانك.',
  },
  {
    titleEn: 'Commitment',
    titleAr: 'الالتزام',
    textEn: 'You are ready to learn, accept feedback and publish regularly.',
    textAr: 'مستعد للتعلم وتقبل الملاحظات والنشر بانتظام.',
  },
  {
    titleEn: 'Responsible conduct',
    titleAr: 'سلوك مسؤول',
    textEn: 'Your content respects the Code of Conduct, other people and the law.',
    textAr: 'يحترم محتواك ميثاق الشرف والآخرين والقانون.',
  },
];

export const talentSteps: readonly Text[] = [
  { en: 'You send the talent application.', ar: 'ترسل طلب تقديم المواهب.' },
  { en: 'We review your accounts and samples of your work.', ar: 'نراجع حساباتك ونماذج من أعمالك.' },
  { en: 'Shortlisted applicants are invited to a conversation.', ar: 'ندعو المرشحين إلى لقاء تعارف.' },
  { en: 'Selected talents agree a development plan with us.', ar: 'نتفق مع المواهب المختارة على خطة تطوير.' },
];

export const talentServices: readonly { titleEn: string; titleAr: string; textEn: string; textAr: string }[] = [
  {
    titleEn: 'Personal branding',
    titleAr: 'بناء العلامة الشخصية',
    textEn: 'Define your identity, your positioning and the message that sets you apart.',
    textAr: 'تحديد هويتك ومكانتك والرسالة التي تميزك.',
  },
  {
    titleEn: 'Media visibility',
    titleAr: 'الظهور الإعلامي',
    textEn: 'Prepare for interviews and appearances, and be considered for suitable media opportunities.',
    textAr: 'الاستعداد للحوارات والظهور الإعلامي، والترشيح للفرص الإعلامية المناسبة.',
  },
  {
    titleEn: 'Talent development',
    titleAr: 'تنمية الموهبة',
    textEn: 'Improve your content, presentation and professional skills through training and guidance.',
    textAr: 'تطوير المحتوى والإلقاء والمهارات المهنية من خلال التدريب والتوجيه.',
  },
];

export type SuccessStory = { name: string; nameAr: string; image?: string; storyEn: string; storyAr: string; link?: string };

/**
 * Published only with the member's written approval. The section on the
 * Stardom Hub stays hidden while this list is empty.
 */
export const successStories: readonly SuccessStory[] = [];
