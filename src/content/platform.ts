import type { Text } from './text';

export type HubId = 'educational-hub' | 'knowledge-hub' | 'consultation-hub' | 'stardom-hub' | 'community-hub';

export type Hub = {
  id: HubId;
  href: string;
  name: Text;
  /** One line that says what a member gets. */
  summary: Text;
  description: Text;
  offers: readonly Text[];
  image: string;
  alt: Text;
  links: readonly { href: string; label: Text }[];
};

export const hubs: readonly Hub[] = [
  {
    id: 'educational-hub',
    href: '/educational-hub/',
    name: { en: 'Educational Hub', ar: 'المركز التعليمي' },
    summary: { en: 'Find your strengths and improve your content', ar: 'اكتشف نقاط قوتك وطوّر محتواك' },
    description: {
      en: 'Specialised training, practical skills and professional guidance for people who are starting out as influencers, or who want to do the job better.',
      ar: 'تدريب متخصص ومهارات عملية وتوجيه مهني لمن يبدأ طريقه في عالم التأثير، ولمن يريد أن يرتقي بمستواه.',
    },
    offers: [
      { en: 'Discover your strengths and find your place in the industry', ar: 'اكتشاف نقاط قوتك وتحديد مكانك في هذه الصناعة' },
      { en: 'Create stronger content and speak to your audience with confidence', ar: 'إنتاج محتوى أقوى ومخاطبة جمهورك بثقة' },
      { en: 'Understand your professional duties and keep up with digital media', ar: 'فهم مسؤولياتك المهنية ومواكبة الإعلام الرقمي' },
    ],
    image: '/assets/services/2.webp',
    alt: { en: 'A creator recording in front of a ring light', ar: 'صانعة محتوى تسجّل أمام إضاءة دائرية' },
    links: [
      { href: '/join/instructor-consultant/', label: { en: 'Teach with us', ar: 'كن مدربًا معنا' } },
      { href: '/articles/', label: { en: 'Read the articles', ar: 'اقرأ المقالات' } },
    ],
  },
  {
    id: 'consultation-hub',
    href: '/consultation-hub/',
    name: { en: 'Consultation Hub', ar: 'مركز الاستشارات' },
    summary: { en: 'Personal advice on your career and contracts', ar: 'مشورة خاصة لمسيرتك المهنية وعقودك' },
    description: {
      en: 'One-to-one professional advice that helps you make informed decisions about your career, your content and the brands you work with.',
      ar: 'مشورة مهنية فردية تساعدك على اتخاذ قرارات مدروسة بشأن مسيرتك ومحتواك والعلامات التجارية التي تتعاون معها.',
    },
    offers: [
      { en: 'Career direction, personal branding and content strategy', ar: 'المسار المهني والعلامة الشخصية واستراتيجية المحتوى' },
      { en: 'Brand partnerships and commercial collaborations', ar: 'الشراكات والتعاون التجاري مع العلامات التجارية' },
      { en: 'The legal, contractual and ethical side of influencer marketing', ar: 'الجوانب القانونية والتعاقدية والأخلاقية للتسويق عبر المؤثرين' },
    ],
    image: '/assets/services/4.webp',
    alt: { en: 'A consultant talking with a client', ar: 'استشارية تتحدث مع أحد العملاء' },
    links: [
      { href: '/collaboration-agreement/', label: { en: 'See the contract template', ar: 'اطّلع على نموذج العقد' } },
      { href: '/join/instructor-consultant/', label: { en: 'Join as a consultant', ar: 'انضم كاستشاري' } },
    ],
  },
  {
    id: 'stardom-hub',
    href: '/stardom-hub/',
    name: { en: 'Stardom Hub', ar: 'مركز النجومية' },
    summary: { en: 'Personal branding and brand opportunities', ar: 'علامتك الشخصية وفرص التعاون مع العلامات التجارية' },
    description: {
      en: 'Support for promising creators who want to be seen: a clear personal brand, media visibility and introductions to suitable brands.',
      ar: 'دعم للمواهب الواعدة التي تريد أن تُرى: علامة شخصية واضحة، وظهور إعلامي، وتعريف بالعلامات التجارية المناسبة.',
    },
    offers: [
      { en: 'Build a recognisable identity that is truly yours', ar: 'بناء هوية مميزة تعبّر عنك حقًا' },
      { en: 'Strengthen your presence online and in the media', ar: 'تعزيز حضورك الرقمي والإعلامي' },
      { en: 'Meet brands and partners that fit your content', ar: 'التعرّف على علامات تجارية وشركاء يناسبون محتواك' },
    ],
    image: '/assets/services/3.webp',
    alt: { en: 'A creator smiling at her phone camera', ar: 'صانعة محتوى تبتسم أمام كاميرا هاتفها' },
    links: [
      { href: '/for-brands/', label: { en: 'How brands work with us', ar: 'كيف تتعاون معنا العلامات التجارية' } },
      { href: '/media-center/', label: { en: 'Visit the media center', ar: 'زُر المركز الإعلامي' } },
    ],
  },
  {
    id: 'community-hub',
    href: '/community-hub/',
    name: { en: 'Community Hub', ar: 'مركز المجتمع' },
    summary: { en: 'Events, networking and shared projects', ar: 'فعاليات وتواصل مهني ومبادرات مشتركة' },
    description: {
      en: 'A professional community where influencers meet experts, journalists, brands and each other.',
      ar: 'مجتمع مهني يلتقي فيه المؤثرون بالخبراء والإعلاميين والعلامات التجارية، وببعضهم بعضًا.',
    },
    offers: [
      { en: 'Events, panels and book signings', ar: 'فعاليات وجلسات نقاشية وحفلات توقيع' },
      { en: 'Introductions to people across the industry', ar: 'التعرّف على العاملين في مختلف مجالات الصناعة' },
      { en: 'Industry news, opportunities and joint initiatives', ar: 'أخبار الصناعة والفرص والمبادرات المشتركة' },
    ],
    image: '/assets/services/5.webp',
    alt: { en: 'Three speakers on stage in front of an audience', ar: 'ثلاثة متحدثين على المنصة أمام الجمهور' },
    links: [
      { href: '/events/', label: { en: 'See the events', ar: 'تصفّح الفعاليات' } },
      { href: '/news/', label: { en: 'Read the news', ar: 'اقرأ الأخبار' } },
    ],
  },
  {
    id: 'knowledge-hub',
    href: '/knowledge-hub/',
    name: { en: 'Knowledge Hub', ar: 'مركز المعرفة' },
    summary: { en: 'Articles, research and books on influence', ar: 'مقالات وأبحاث وكتب عن صناعة التأثير' },
    description: {
      en: 'Everything we publish about the influence industry, open to everyone: articles, research, books and the podcast.',
      ar: 'كل ما ننشره عن صناعة التأثير متاح للجميع: المقالات والأبحاث والكتب والبودكاست.',
    },
    offers: [
      { en: 'Follow digital trends and new technology', ar: 'متابعة الاتجاهات الرقمية والتقنيات الجديدة' },
      { en: 'Learn how media and audiences are changing', ar: 'فهم التحولات في الإعلام والجمهور' },
      { en: 'Use research and reference documents in your work', ar: 'الاستفادة من الأبحاث والوثائق المرجعية في عملك' },
    ],
    image: '/assets/services/1.webp',
    alt: { en: 'A full conference hall watching a panel', ar: 'قاعة مؤتمرات ممتلئة تتابع جلسة نقاشية' },
    links: [
      { href: '/research/', label: { en: 'Research and reports', ar: 'الأبحاث والتقارير' } },
      { href: '/books/', label: { en: 'Books', ar: 'الكتب' } },
      { href: '/podcasts/', label: { en: 'Podcast', ar: 'البودكاست' } },
      { href: '/join/research-contributor/', label: { en: 'Contribute research', ar: 'ساهم بأبحاثك' } },
    ],
  },
];

export const about = {
  title: { en: 'About Influencer Planet', ar: 'عن كوكب المؤثرين' },
  intro: {
    en: 'Influencer Planet is a media and knowledge platform for the influence industry. Dr. Germien Amer founded it in January 2023.',
    ar: 'كوكب المؤثرين منصة إعلامية ومعرفية متخصصة في صناعة التأثير، أسستها د. جرمين عامر في يناير ٢٠٢٣.',
  },
  story: [
    {
      en: 'Influencers now shape what people know, buy and believe. We study that change and explain it, through articles, books, research, a podcast and public events.',
      ar: 'أصبح المؤثرون يشكّلون ما يعرفه الناس وما يشترونه وما يؤمنون به. نحن ندرس هذا التحوّل ونشرحه من خلال المقالات والكتب والأبحاث والبودكاست والفعاليات.',
    },
    {
      en: 'We also work with the people behind the content. We help creators build skills, credibility and a career that lasts, and we connect them with media, universities and businesses.',
      ar: 'ونعمل أيضًا مع الإنسان الذي يقف خلف المحتوى. نساعد صنّاع المحتوى على بناء المهارة والمصداقية ومسيرة مهنية مستدامة، ونربطهم بالمؤسسات الإعلامية والأكاديمية والتجارية.',
    },
  ],
  beliefsTitle: { en: 'What makes us different', ar: 'ما الذي يميزنا' },
  beliefs: [
    {
      title: { en: 'We develop influencers', ar: 'نطوّر المؤثرين' },
      text: { en: 'Promotion alone is not enough. We help people grow the skills behind their influence.', ar: 'الترويج وحده لا يكفي. نساعد المؤثر على تنمية المهارات التي يقوم عليها تأثيره.' },
    },
    {
      title: { en: 'We look past follower counts', ar: 'ننظر إلى ما وراء عدد المتابعين' },
      text: { en: 'Knowledge, credibility, professional skill and real impact matter more.', ar: 'المعرفة والمصداقية والمهارة المهنية والأثر الحقيقي أهم.' },
    },
    {
      title: { en: 'We treat influence as a profession', ar: 'نتعامل مع التأثير كمهنة' },
      text: { en: 'It takes continuous learning, and it carries responsibility.', ar: 'مهنة تتطلب التعلّم المستمر، وتحمل مسؤولية تجاه الجمهور.' },
    },
  ],
  vision: {
    en: 'To be a leading home for knowledge about influencer media, and to help build an influence industry that is more aware, credible, ethical and inventive.',
    ar: 'أن نكون المنصة الرائدة للمعرفة في إعلام المؤثرين، وأن نسهم في بناء صناعة تأثير أكثر وعيًا ومصداقية وأخلاقية وابتكارًا.',
  },
  mission: {
    en: 'To move the conversation from “Who is influential?” to “How can influence do good?” We turn research into ideas that creators, brands, journalists and audiences can use.',
    ar: 'أن ننقل السؤال من «من هو المؤثر؟» إلى «كيف يصنع التأثير أثرًا نافعًا؟». نحوّل البحث إلى أفكار يستفيد منها صنّاع المحتوى والعلامات التجارية والإعلاميون والجمهور.',
  },
  goalsTitle: { en: 'Our seven goals', ar: 'أهدافنا السبعة' },
  goals: [
    { title: { en: 'A specialised platform', ar: 'منصة متخصصة' }, text: { en: 'Follow, analyse and document the influence industry with well-researched content.', ar: 'رصد صناعة التأثير وتحليلها وتوثيقها بمحتوى معرفي وبحثي.' } },
    { title: { en: 'Professional standards', ar: 'الاحترافية' }, text: { en: 'Strengthen creators’ media, communication and technology skills, and their sense of responsibility.', ar: 'رفع كفاءة صنّاع المحتوى إعلاميًا واتصاليًا وتقنيًا، وترسيخ المسؤولية المهنية.' } },
    { title: { en: 'Trust and credibility', ar: 'الثقة والمصداقية' }, text: { en: 'Promote transparency, and warn about misinformation and hidden advertising.', ar: 'نشر ثقافة الشفافية والتوعية بمخاطر المعلومات المضللة والإعلانات غير المُفصح عنها.' } },
    { title: { en: 'Bridges between people', ar: 'جسور التواصل' }, text: { en: 'Bring influencers together with media, businesses and universities.', ar: 'الجمع بين المؤثرين والمؤسسات الإعلامية والتجارية والأكاديمية.' } },
    { title: { en: 'The creator economy', ar: 'اقتصاد صناعة المحتوى' }, text: { en: 'Highlight investment and business opportunities for creators and brands.', ar: 'تسليط الضوء على الفرص الاستثمارية والتجارية لصنّاع المحتوى والعلامات التجارية.' } },
    { title: { en: 'The future of media', ar: 'مستقبل الإعلام' }, text: { en: 'Track how AI, virtual influencers and new technology change communication.', ar: 'متابعة أثر الذكاء الاصطناعي والمؤثرين الافتراضيين والتقنيات الناشئة على الاتصال.' } },
    { title: { en: 'Digital awareness', ar: 'الوعي الرقمي' }, text: { en: 'Encourage critical thinking so audiences can judge what they see online.', ar: 'تنمية التفكير النقدي ليتعامل الجمهور بوعي مع ما يراه على الإنترنت.' } },
  ],
} as const;
