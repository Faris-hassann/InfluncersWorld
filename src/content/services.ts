export interface HubItem {
  id: string;
  roman: string;
  arabicOrder: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  fallbackImage: string;
  altEn: string;
  altAr: string;
  href: string;
}

export interface ServiceItem {
  number: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  hubId: string;
}

export const brandTaglines = {
  enPrimary: 'Understanding Influence. Empowering Creators. Shaping the Future.',
  enSecondary: 'Where Influencers Grow, Knowledge Leads, and Influence Becomes a Profession.',
  enClosing: 'Discover Your Potential. Develop Your Skills. Build Your Influence. Shine Beyond Limits.',
  arPrimary: 'ندرك فلسفة التأثير .. نمكّن المؤثرين .. ونصنع المستقبل.',
  arClosing: 'اكتشف إمكاناتك.. طوّر مهاراتك.. ابنِ نفوذك.. كوكب المؤثرين .. بوابتك للنجومية واحتراف التأثير',
} as const;

export const platformIdentity = {
  welcomeEn: 'Welcome to Influencers Planet',
  welcomeAr: 'أهلاً بك على كوكب المؤثرين',
  introParagraphsEn: [
    'Influencers Planet is a specialized media and professional development platform dedicated to empowering content creators and influencers to transform their talents into professional influence and sustainable success.',
    'We believe that being an influencer is much more than gaining followers, creating content, or securing advertising deals. It is about building knowledge, developing professional skills, understanding the dynamics of the digital world, creating meaningful connections, and using influence responsibly.',
  ],
  introParagraphsAr: [
    'كوكب المؤثرين هو منصة إعلامية ومهنية متخصصة، تستهدف تمكين صناع المحتوى والإنفلونسر، ومساعدتهم على تحويل مواهبهم إلى تأثير احترافي ونجاح مستدام.',
    'نحن نؤمن بأن صناعة الإنفلونسر تتجاوز حدود المعرفة، وتنمية المهارات المهنية، وفهم ديناميكيات العالم الرقمي، وتكوين علاقات مؤثرة، واستخدام النفوذ الرقمي بمسؤولية ووعي.',
  ],
  investHeadingEn: 'We invest in the Influencer behind the content.',
  investHeadingAr: 'الاستثمار في الإنسان المؤثر .. والمحتوى',
  investBodyEn:
    'Through professional training, educational content, specialized consultancy, industry insights, and development opportunities, we help aspiring and established influencers discover their potential, strengthen their professional capabilities, build their personal brands, and expand their influence.',
  investBodyAr:
    'ومن خلال التدريب المهني، والمحتوى التعليمي، والاستشارات المتخصصة، ومتابعة تطورات صناعة التأثير، وإتاحة فرص التطوير المهني؛ نشجع ونساعد الإنفلونسر الطموحين والمحترفين على اكتشاف إمكاناتهم، وتعزيز قدراتهم المهنية، وبناء علامات شخصية متميزة، وتوسيع نطاق تأثيرهم.',
  differentHeadingEn: 'What Makes Influencers Planet Different?',
  differentHeadingAr: 'ما الذي يميز منصة كوكب المؤثرين؟',
  differentPointsEn: [
    'We don’t simply promote influencers — we help develop their influence skills.',
    'We don’t just look at followers — we focus on knowledge, credibility, professional skills, and meaningful impact.',
    'We don’t consider influence a temporary trend — rather we look at it as a profession that requires continuous learning, development, and responsibility.',
  ],
  differentPointsAr: [
    'نحن نتعامل مع التأثير باعتباره مهنة تتطلب التعلم المستمر، والتطوير الدائم، والالتزام بالمسؤولية المهنية والأخلاقية.',
    'نعمل على تطوير مهارات المؤثرين وتنمية قدراتهم على التأثير الحقيقي، وليس مجرد الترويج أو ملاحقة أعداد المتابعين.',
    'نهتم بالمعرفة، والمصداقية، والمهارات المهنية، والأثر الإيجابي المستدام في المجتمع.',
  ],
  visionEn:
    'To become a leading professional destination for influencers, contributing to the development of a knowledgeable, skilled, responsible, and influential generation of content creators.',
  visionAr:
    'أن يصبح كوكب المؤثرين وجهة مهنية رائدة ومتخصصة للمؤثرين وصناع المحتوى، تسهم في إعداد جيل جديد من المؤثرين يمتلك المعرفة والمهارة والمسؤولية والقدرة على صناعة تأثير حقيقي ومستدام في المجتمع.',
  promiseEn:
    'At Influencers Planet, your journey does not end when you gain followers. It begins when you decide to grow.',
  promiseAr:
    'في كوكب المؤثرين، رحلتك لا تنتهي عندما تكتسب المزيد من المتابعين.. بل تبدأ عندما تقرر أن تتطور!',
} as const;

/**
 * The 5 Influencer Planet Hubs paired with the 5 new service images in public/assets/services/.
 */
export const planetHubs: readonly HubItem[] = [
  {
    id: 'educational-hub',
    roman: 'I',
    arabicOrder: 'أولاً',
    titleEn: 'Influencers Planet Educational Hub',
    titleAr: 'المركز التعليمي لكوكب المؤثرين',
    taglineEn: 'Your talent deserves the right training and a professional start.',
    taglineAr: 'لأن موهبتك تستحق التدريب الصحيح والانطلاقة المهنية السليمة.',
    descriptionEn:
      'Empowering aspiring and emerging influencers with specialized training programs, practical skills, and professional guidance to build their personal brands, create impactful content, and launch successful influencer careers.',
    descriptionAr:
      'نمكن المواهب الطموحة والإنفلونسر الناشئين من خلال برامج تدريبية متخصصة، وتنمية المهارات العملية، والتوجيه المهني؛ لمساعدتهم على بناء علاماتهم الشخصية، وإنتاج محتوى مؤثر، وبدء مسيرة مهنية ناجحة في عالم التأثير الرقمي.',
    image: '/assets/services/2.webp',
    fallbackImage: '/assets/services/2.jpeg',
    altEn: 'Learn to Influence — Training and Talent Discovery at Influencers Planet',
    altAr: 'تعلّم التأثير — التدريب واكتشاف المواهب في كوكب المؤثرين',
    href: '/educational-hub/',
  },
  {
    id: 'knowledge-hub',
    roman: 'II',
    arabicOrder: 'ثانياً',
    titleEn: 'Influencer Planet Knowledge Hub',
    titleAr: 'مركز المعرفة لكوكب المؤثرين',
    taglineEn: 'Your popularity is an asset. Your knowledge and professionalism make it sustainable.',
    taglineAr: 'شعبيتك ومعرفتك واحترافيتك .. هما ضمان استدامته.',
    descriptionEn:
      'Providing influencers with continuous learning opportunities, industry insights, updated knowledge, and educational resources to strengthen their professional expertise, understand digital trends, and stay ahead in the evolving influencer industry.',
    descriptionAr:
      'نوفر للإنفلونسر فرص التعلم المستمر، والمعرفة المتخصصة، والرؤى الحديثة حول صناعة التأثير، وكذا الموارد التعليمية التي تساعدهم على تطوير خبراتهم المهنية، ومواكبة الاتجاهات الرقمية، ومتابعة تطورات صناعة المحتوى والتأثير.',
    image: '/assets/services/1.webp',
    fallbackImage: '/assets/services/1.jpeg',
    altEn: 'Influencers Planet Knowledge Hub — Industry Insights, Panels and Continuous Learning',
    altAr: 'مركز المعرفة لكوكب المؤثرين — الرؤى المتخصصة والتعلم المستمر',
    href: '/knowledge-hub/',
  },
  {
    id: 'consultation-hub',
    roman: 'III',
    arabicOrder: 'ثالثاً',
    titleEn: 'Influencer Planet Consultation Hub',
    titleAr: 'مركز الاستشارات لكوكب المؤثرين',
    taglineEn: 'The right advice can turn your influence into a successful career.',
    taglineAr: 'المشورة الصحيحة .. قد تحول نفوذك إلى مسيرة مهنية ناجحة.',
    descriptionEn:
      'Offering specialized professional consultations and tailored guidance to help influencers make informed decisions, develop their personal brands, improve their content strategies, understand commercial collaborations, and navigate the legal, ethical, and professional aspects of influencer marketing.',
    descriptionAr:
      'نقدم استشارات مهنية متخصصة وحلولاً تتناسب مع مختلف احتياجات الإنفلونسر، بهدف مساعدتهم على اتخاذ قرارات سليمة، وتطوير علامتهم الشخصية، وتحسين استراتيجيات المحتوى، وفهم طبيعة الشراكات التجارية، والتعامل باحترافية مع الجوانب القانونية والأخلاقية والمهنية للتسويق عبر المؤثرين.',
    image: '/assets/services/4.webp',
    fallbackImage: '/assets/services/4.jpeg',
    altEn: 'Expert Consultancy — Personal Guidance and Professional Support at Influencers Planet',
    altAr: 'الاستشارات المتخصصة — التوجيه الشخصي والدعم المهني في كوكب المؤثرين',
    href: '/join/#consultation',
  },
  {
    id: 'stardom-hub',
    roman: 'IV',
    arabicOrder: 'رابعاً',
    titleEn: 'Influencer Planet Stardom Hub',
    titleAr: 'مركز النجومية لكوكب المؤثرين',
    taglineEn: 'Discover your potential. Develop your influence. Build your success story.',
    taglineAr: 'اكتشف موهبتك.. طور تأثيرك.. واصنع قصة نجاحك.',
    descriptionEn:
      'Identifying promising talents and providing them with professional exposure, career development opportunities, media visibility, and access to relevant collaborations and partnerships that help transform their potential into meaningful and sustainable influence.',
    descriptionAr:
      'نعمل على اكتشاف المواهب الواعدة، ودعمها من خلال فرص الظهور الإعلامي، والتطوير المهني، وتعزيز الحضور الرقمي، وإتاحة فرص التعاون والشراكات المناسبة، بما يساعد على تحويل الموهبة والإمكانات إلى تأثير حقيقي ومستدام.',
    image: '/assets/aboutusMobile1.webp',
    fallbackImage: '/assets/aboutusMobile1.jpeg',
    altEn: 'A male content creator recording an episode in his studio',
    altAr: 'صانع محتوى يسجل حلقة داخل الاستوديو',
    href: '/stardom-hub/',
  },
  {
    id: 'community-hub',
    roman: 'V',
    arabicOrder: 'خامساً',
    titleEn: 'Influencers Planet Community Hub',
    titleAr: 'مجتمع كوكب المؤثرين',
    taglineEn: 'Connect, collaborate, and grow together.',
    taglineAr: 'تواصل.. تشارك.. وتطور مع مجتمع يصنع التأثير.',
    descriptionEn:
      'Building an interactive professional community that brings influencers together with experts, media professionals, brands, and industry stakeholders through networking opportunities, events, knowledge exchange, collaborative initiatives, and meaningful partnerships.',
    descriptionAr:
      'نبني مجتمعاً مهنياً تفاعلياً يجمع المؤثرين بالخبراء والإعلاميين والعلامات التجارية ومختلف الأطراف المعنية بصناعة التأثير، من خلال فرص التشبيك المهني، والفعاليات والندوات، وتبادل الخبرات والمعرفة، والمبادرات المشتركة، وبناء شراكات ذات قيمة مضافة للجميع.',
    image: '/assets/services/5.webp',
    fallbackImage: '/assets/services/5.jpeg',
    altEn: 'Influencer Community — Events, Opportunities and Networking at Influencers Planet',
    altAr: 'مجتمع المؤثرين — الفعاليات والفرص والتشبيك المهني في كوكب المؤثرين',
    href: '/community-hub/',
  },
] as const;

export const platformServices: readonly ServiceItem[] = [
  {
    number: '01',
    titleEn: 'Influencer Training & Talent Development',
    titleAr: 'التدريب واكتشاف وتنمية مواهب المؤثرين',
    descriptionEn:
      'Helping aspiring influencers discover their potential and acquire the essential skills needed to enter the influencer industry, create compelling content, communicate effectively, and build an authentic digital presence.',
    descriptionAr:
      'نساعد المواهب الطموحة على اكتشاف قدراتها، واكتساب المهارات الأساسية اللازمة لدخول عالم صناعة التأثير، وإنتاج محتوى جذاب، والتواصل بفاعلية مع الجمهور، وبناء حضور رقمي يعكس هويتهم وشخصيتهم الحقيقية.',
    hubId: 'educational-hub',
  },
  {
    number: '02',
    titleEn: 'Education & Knowledge Building',
    titleAr: 'التعليم وبناء المعرفة',
    descriptionEn:
      'Providing educational resources, specialized articles, insights, and learning opportunities that keep influencers informed about industry developments, digital trends, media practices, and emerging technologies.',
    descriptionAr:
      'نوفر مصادر تعليمية ومقالات متخصصة ورؤى معرفية وفرصاً للتعلم المستمر، تساعد المؤثرين على مواكبة تطورات الصناعة، والاتجاهات الرقمية الحديثة، والممارسات الإعلامية، والتكنولوجيات الناشئة.',
    hubId: 'knowledge-hub',
  },
  {
    number: '03',
    titleEn: 'Professional Development',
    titleAr: 'التطوير المهني',
    descriptionEn:
      'Equipping influencers with the knowledge and competencies needed to advance their careers, improve content quality, understand their professional responsibilities, and adapt to the evolving digital media landscape.',
    descriptionAr:
      'نعمل على تزويد المؤثرين بالمعارف والكفاءات اللازمة لتطوير مسيرتهم المهنية، والارتقاء بجودة المحتوى، وفهم مسؤولياتهم المهنية، والتكيف مع المتغيرات المتسارعة في المشهد الإعلامي الرقمي.',
    hubId: 'educational-hub',
  },
  {
    number: '04',
    titleEn: 'Professional Consultancy & Guidance',
    titleAr: 'الاستشارات والتوجيه المهني',
    descriptionEn:
      'Offering specialized guidance and consultancy to help influencers make informed career decisions, strengthen their personal brands, overcome professional challenges, and identify new opportunities for growth.',
    descriptionAr:
      'نقدم استشارات متخصصة وتوجيهاً مهنياً يساعد الإنفلونسر على اتخاذ قرارات بشأن مستقبلهم المهني، وتعزيز علاماتهم الشخصية، والتغلب على التحديات التي تواجههم، واكتشاف فرص جديدة للنمو والتطور.',
    hubId: 'consultation-hub',
  },
  {
    number: '05',
    titleEn: 'Personal Branding & Stardom Growth',
    titleAr: 'بناء العلامة الشخصية وتنمية النجومية',
    descriptionEn:
      'Supporting influencers in building their professional identities, enhancing their visibility, developing their unique positioning, and transforming their individual talents into recognizable and sustainable personal brands.',
    descriptionAr:
      'ندعم المؤثرين في بناء هويتهم المهنية، وتعزيز ظهورهم الإعلامي والرقمي، وتحديد مكانتهم المميزة في سوق التأثير، وتحويل مواهبهم الفردية إلى علامات شخصية معروفة وقادرة على تحقيق النجاح والاستمرارية.',
    hubId: 'stardom-hub',
  },
  {
    number: '06',
    titleEn: 'Influencer Industry News & Community Engagement',
    titleAr: 'مجتمع كوكب المؤثرين وأخبار الصناعة',
    descriptionEn:
      'Keeping influencers connected to the latest industry updates, activities, events, opportunities, success stories, and developments shaping the influencer economy.',
    descriptionAr:
      'نحرص على إبقاء المؤثرين على تواصل دائم مع أحدث الأخبار والتطورات في صناعة التأثير، والأنشطة والفعاليات، والفرص المهنية، وقصص النجاح، والمبادرات التي تسهم في تشكيل اقتصاد صناعة المحتوى والتأثير.',
    hubId: 'community-hub',
  },
] as const;
