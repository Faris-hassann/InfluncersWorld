import type { ArticleTopicId } from '../lib/topics';

/**
 * Influencer industry briefing shown on /knowledge-hub/industry-briefing/.
 * Source: "News, Trends & Events" editorial file, 25 December 2026. Summaries are
 * paraphrases, not quotations; each links to its original source.
 */
export const briefingDate = '2026-12-25';

export type BriefingNews = {
  id: number;
  date: string;
  placeEn: string;
  placeAr: string;
  topicId: ArticleTopicId;
  titleEn: string;
  titleAr: string;
  textEn: string;
  textAr: string;
  /** Why it matters to the influencer industry. */
  angleEn: string;
  angleAr: string;
  sourceEn: string;
  sourceAr: string;
  url: string;
};

export type BriefingEvent = {
  titleEn: string;
  titleAr: string;
  whenEn: string;
  whenAr: string;
  placeEn: string;
  placeAr: string;
  textEn: string;
  textAr: string;
  sourceEn: string;
  sourceAr: string;
  url: string;
  /** Last day, when confirmed. The event is hidden once it has passed. */
  ends?: string;
};

export const briefingNews: readonly BriefingNews[] = [
  {
    id: 1,
    date: "2026-11-02",
    placeEn: "Egypt",
    placeAr: "مصر",
    topicId: "ethics-regulations",
    titleEn: "Egypt discusses support and professional recognition for content creators",
    titleAr: "مصر تناقش دعم صناع المحتوى والاعتراف المهني بصناعة التأثير",
    textEn: "State Minister for Information Diaa Rashwan met around 70 Egyptian content creators and influencers. Discussions included professional recognition, an organizing framework, improved access to official information and plans for a first national forum in early 2027.",
    textAr: "التقى وزير الدولة للإعلام ضياء رشوان نحو ٧٠ من صناع المحتوى والمؤثرين المصريين. وتناولت المناقشات الاعتراف المهني، وإطارًا لتنظيم القطاع، وتيسير الوصول إلى المعلومات الرسمية، والاستعداد لعقد أول منتدى وطني لصناع المحتوى في أوائل ٢٠٢٧.",
    angleEn: "Professional recognition, media literacy and the relationship between creators and official information sources.",
    angleAr: "الاعتراف المهني والثقافة الإعلامية وعلاقة صناع المحتوى بمصادر المعلومات الرسمية.",
    sourceEn: "Ahram Online",
    sourceAr: "الأهرام أونلاين",
    url: "https://english.ahram.org.eg/NewsContentP/1/581447/Egypt/Egypt%E2%80%99s-state-information-minister-pledges-support.aspx"
  },
  {
    id: 2,
    date: "2026-12-21",
    placeEn: "UAE",
    placeAr: "الإمارات",
    topicId: "marketing-economy",
    titleEn: "Dubai’s 1 Billion Followers Summit adds a creator–brand partnership platform",
    titleAr: "قمة المليار متابع في دبي تعزز فرص الشراكة بين صناع المحتوى والعلامات التجارية",
    textEn: "Publicis Groupe Middle East announced “The Majlis of Creators” at the fifth 1 Billion Followers Summit, designed to connect emerging creators with brands and explore future partnerships.",
    textAr: "أعلنت Publicis Groupe Middle East تنظيم «مجلس صناع المحتوى» ضمن الدورة الخامسة من قمة المليار متابع، بهدف ربط الجيل الجديد من صناع المحتوى بالعلامات التجارية واستكشاف فرص التعاون.",
    angleEn: "The growing role of agencies and structured brand partnerships in the regional creator economy.",
    angleAr: "دور الوكالات والشراكات المنظمة في اقتصاد صناع المحتوى بالمنطقة.",
    sourceEn: "Emirates News Agency (WAM)",
    sourceAr: "وكالة أنباء الإمارات (وام)",
    url: "https://www.wam.ae/en/article/c3v3ku3-publicis-groupe-middle-east-organise-%E2%80%98the-majlis"
  },
  {
    id: 3,
    date: "2026-12-18",
    placeEn: "International",
    placeAr: "دولي",
    topicId: "influencer-industry",
    titleEn: "Creators are moving closer to mainstream entertainment and media",
    titleAr: "صناع المحتوى يقتربون من صناعة الترفيه والإعلام التقليدي",
    textEn: "TIME’s year-end review describes creators expanding into mainstream entertainment, television partnerships, creator-led films and micro-dramas. It also notes that creator earnings remain uneven despite rapid growth in the wider market.",
    textAr: "يرصد تقرير TIME السنوي توسع صناع المحتوى في مجالات الترفيه السائد، والشراكات التلفزيونية، والأفلام التي يقودها المبدعون، والدراما القصيرة المخصصة للهاتف. ويشير أيضًا إلى تفاوت الدخول رغم نمو السوق.",
    angleEn: "From influencer to media entrepreneur: ownership, formats and sustainable business models.",
    angleAr: "من مؤثر إلى رائد أعمال إعلامي: الملكية وأشكال المحتوى ونماذج الأعمال المستدامة.",
    sourceEn: "TIME",
    sourceAr: "TIME",
    url: "https://time.com/article/2026/12/18/2026-revealed-about-the-creator-economy/"
  },
  {
    id: 4,
    date: "2026-12-06",
    placeEn: "United Kingdom",
    placeAr: "المملكة المتحدة",
    topicId: "ethics-regulations",
    titleEn: "UK creators face growing scrutiny over advertising disclosure",
    titleAr: "المؤثرون في بريطانيا يواجهون تدقيقًا متزايدًا بشأن الإفصاح عن الإعلانات",
    textEn: "The Guardian reports concerns that creators’ paid promotions are not always clearly labelled as advertising, putting audience trust and compliance with advertising rules under pressure.",
    textAr: "تناول تقرير The Guardian مخاوف من عدم تمييز بعض المنشورات المدفوعة بوضوح باعتبارها إعلانات، بما يضع ثقة الجمهور والالتزام بقواعد الإعلان تحت ضغط.",
    angleEn: "Who is accountable for disclosure: the creator, the agency, the platform or the brand?",
    angleAr: "من المسؤول عن الإفصاح: المؤثر أم الوكالة أم المنصة أم العلامة التجارية؟",
    sourceEn: "The Guardian",
    sourceAr: "The Guardian",
    url: "https://www.theguardian.com/media/2026/dec/06/online-creators-risk-losing-audience-trust-by-flouting-ad-rules-report-warns"
  },
  {
    id: 5,
    date: "2026-12-21",
    placeEn: "United Kingdom",
    placeAr: "المملكة المتحدة",
    topicId: "cybersecurity",
    titleEn: "UK social media age restrictions may reshape influencer audiences",
    titleAr: "قيود استخدام منصات التواصل للأطفال قد تعيد تشكيل جماهير المؤثرين",
    textEn: "The Financial Times examines the possible effects of planned UK age restrictions on creators whose audiences include children, including potential changes to content strategies, reach and commercial partnerships. The policy details are still developing.",
    textAr: "يبحث تقرير Financial Times التأثير المحتمل للقيود العمرية المزمع تطبيقها في بريطانيا على المؤثرين الذين تضم جماهيرهم أطفالًا، بما في ذلك تغير استراتيجيات المحتوى والوصول والشراكات التجارية. ولا تزال تفاصيل التنفيذ قيد التطور.",
    angleEn: "Child digital safety, audience demographics and the commercial implications of age-based platform rules.",
    angleAr: "سلامة الأطفال الرقمية والتركيبة العمرية للجمهور والآثار التجارية للقيود العمرية.",
    sourceEn: "Financial Times",
    sourceAr: "Financial Times",
    url: "https://www.ft.com/content/f995e02f-9c65-4cf4-b52c-24e92d183c83"
  },
  {
    id: 6,
    date: "2026-12-25",
    placeEn: "International",
    placeAr: "دولي",
    topicId: "marketing-economy",
    titleEn: "The creator economy is expanding—but creator income remains unequal",
    titleAr: "اقتصاد صناع المحتوى يتوسع.. لكن الدخول لا تزال غير متكافئة",
    textEn: "Business Insider’s latest analysis highlights the growth of creator-produced long-form shows, viewing on connected TVs and creator commerce, while showing that advertising payments are concentrated among a relatively small share of creators.",
    textAr: "يسلط تحليل Business Insider الضوء على نمو البرامج طويلة الشكل التي ينتجها صناع المحتوى، ومشاهدات التلفزيون المتصل بالإنترنت، والتجارة عبر صناع المحتوى، مع الإشارة إلى تركز عوائد الإعلانات لدى نسبة محدودة من المبدعين.",
    angleEn: "The creator economy’s opportunity gap: how can emerging and niche creators build sustainable income?",
    angleAr: "فجوة الفرص في اقتصاد صناع المحتوى: كيف يحقق المبدعون الناشئون والمتخصصون دخلًا مستدامًا؟",
    sourceEn: "Business Insider",
    sourceAr: "Business Insider",
    url: "https://www.businessinsider.com/4-stats-show-how-creators-becoming-traditional-media-2026-12"
  },
  {
    id: 7,
    date: "2026-12-20",
    placeEn: "International",
    placeAr: "دولي",
    topicId: "marketing-economy",
    titleEn: "Influencer marketing raises a strategic question for major brands",
    titleAr: "التسويق عبر المؤثرين يطرح تساؤلًا استراتيجيًا أمام العلامات التجارية الكبرى",
    textEn: "The Times examines the balance between creator-led marketing and traditional television advertising, asking whether brands risk over-optimizing for short-term digital performance at the expense of long-term brand building.",
    textAr: "يناقش تقرير The Times التوازن بين التسويق عبر صناع المحتوى والإعلانات التلفزيونية التقليدية، ويتساءل عما إذا كانت العلامات التجارية تخاطر بالتركيز على نتائج رقمية قصيرة الأجل على حساب بناء العلامة التجارية طويل الأجل.",
    angleEn: "Influencer marketing versus traditional advertising: competition or an integrated media strategy?",
    angleAr: "التسويق عبر المؤثرين والإعلان التقليدي: منافسة أم استراتيجية إعلامية متكاملة؟",
    sourceEn: "The Times",
    sourceAr: "The Times",
    url: "https://www.thetimes.com/business/companies-markets/article/unilever-influencers-tv-ads-6j7dm32kg"
  }
];

export const briefingTrends: readonly { titleEn: string; titleAr: string; textEn: string; textAr: string }[] = [
  {
    titleEn: "AI-generated and virtual influencers",
    titleAr: "المؤثرون الافتراضيون والمحتوى المولد بالذكاء الاصطناعي",
    textEn: "Disclosure, authenticity, rights and audience trust.",
    textAr: "الإفصاح والمصداقية والحقوق وثقة الجمهور."
  },
  {
    titleEn: "Creator-led media",
    titleAr: "الإعلام الذي يقوده صناع المحتوى",
    textEn: "Long-form shows, podcasts, micro-dramas and streaming partnerships.",
    textAr: "البرامج الطويلة والبودكاست والدراما القصيرة وشراكات البث."
  },
  {
    titleEn: "Creator commerce",
    titleAr: "التجارة عبر صناع المحتوى",
    textEn: "Social shopping, affiliate links and measurable sales.",
    textAr: "التسوق الاجتماعي وروابط التسويق بالعمولة وقياس المبيعات."
  },
  {
    titleEn: "Niche and expert creators",
    titleAr: "المؤثرون المتخصصون وأصحاب الخبرة",
    textEn: "Trust and specialist communities rather than follower count alone.",
    textAr: "الثقة والمجتمعات المتخصصة بدلًا من عدد المتابعين وحده."
  },
  {
    titleEn: "Advertising transparency",
    titleAr: "الشفافية في الإعلانات",
    textEn: "Clear disclosure of paid partnerships and gifted products.",
    textAr: "الإفصاح الواضح عن الشراكات المدفوعة والمنتجات المهداة."
  },
  {
    titleEn: "Child influencer protection",
    titleAr: "حماية الأطفال المؤثرين",
    textEn: "Privacy, consent, working conditions and monetization safeguards.",
    textAr: "الخصوصية والموافقة وظروف العمل وضمانات تحقيق الدخل."
  },
  {
    titleEn: "Creator income sustainability",
    titleAr: "استدامة دخل صناع المحتوى",
    textEn: "Diversification, contracts, usage rights and platform dependency.",
    textAr: "تنويع مصادر الدخل والعقود وحقوق الاستخدام والاعتماد على المنصات."
  }
];

export const briefingEvents: readonly BriefingEvent[] = [
  {
    titleEn: "1 Billion Followers Summit 2027",
    titleAr: "قمة المليار متابع ٢٠٢٧",
    textEn: "A major creator-economy gathering organized by the UAE Government Media Office. The official site lists venues including Jumeirah Emirates Towers, DIFC and the Museum of the Future. WAM reported that ticket packages had sold out on 1 December 2026; check the official site for updates and any industry access opportunities.",
    textAr: "تجمع رئيسي لاقتصاد صناع المحتوى تنظمه حكومة الإمارات. ويحدد الموقع الرسمي مواقع تشمل أبراج الإمارات ومركز دبي المالي العالمي ومتحف المستقبل. وأفادت وكالة أنباء الإمارات بنفاد باقات التذاكر في ١ ديسمبر ٢٠٢٦؛ يُرجى مراجعة الموقع الرسمي لأي تحديثات أو فرص حضور مهنية.",
    sourceEn: "Official summit website",
    sourceAr: "الموقع الرسمي للقمة",
    url: "https://www.1billionsummit.com/",
    whenEn: "8–10 January 2027",
    whenAr: "٨–١٠ يناير ٢٠٢٧",
    placeEn: "Dubai, UAE",
    placeAr: "دبي، الإمارات",
    ends: "2027-01-10"
  },
  {
    titleEn: "The Majlis of Creators – 1 Billion Followers Summit",
    titleAr: "مجلس صناع المحتوى – قمة المليار متابع",
    textEn: "A dedicated initiative announced by Publicis Groupe Middle East to connect emerging creators with brands and explore partnerships during the summit.",
    textAr: "مبادرة أعلنتها Publicis Groupe Middle East لربط صناع المحتوى الصاعدين بالعلامات التجارية واستكشاف فرص التعاون خلال القمة.",
    sourceEn: "Emirates News Agency (WAM)",
    sourceAr: "وكالة أنباء الإمارات (وام)",
    url: "https://www.wam.ae/en/article/c3v3ku3-publicis-groupe-middle-east-organise-%E2%80%98the-majlis",
    whenEn: "8–10 January 2027",
    whenAr: "٨–١٠ يناير ٢٠٢٧",
    placeEn: "Dubai, UAE",
    placeAr: "دبي، الإمارات",
    ends: "2027-01-10"
  },
  {
    titleEn: "IAB Annual Leadership Meeting 2027",
    titleAr: "الاجتماع السنوي للقيادات – IAB ٢٠٢٧",
    textEn: "IAB’s 2027 calendar identifies this meeting as a key gathering on the forces shaping digital advertising, including AI agents, creators and media investment.",
    textAr: "يضع جدول IAB لعام ٢٠٢٧ هذا الاجتماع ضمن الفعاليات الرئيسية لمناقشة التحولات في الإعلان الرقمي، بما يشمل وكلاء الذكاء الاصطناعي وصناع المحتوى والاستثمار الإعلامي.",
    sourceEn: "Interactive Advertising Bureau (IAB)",
    sourceAr: "Interactive Advertising Bureau (IAB)",
    url: "https://www.iab.com/news/iab-announces-2027-events/",
    whenEn: "1–3 February 2027",
    whenAr: "١–٣ فبراير ٢٠٢٧",
    placeEn: "San Antonio, USA",
    placeAr: "سان أنطونيو، الولايات المتحدة",
    ends: "2027-02-03"
  },
  {
    titleEn: "IAB CreatorFronts 2027",
    titleAr: "ملتقى IAB CreatorFronts ٢٠٢٧",
    textEn: "A creator advertising marketplace connecting creators, platforms, networks and brand or agency buyers. The official page outlines creator-led media, livestreaming, podcasts, gaming and trust-based partnerships.",
    textAr: "منصة أعمال للإعلان عبر صناع المحتوى تجمع المبدعين والمنصات والشبكات وممثلي العلامات التجارية والوكالات. وتتناول الإعلام الذي يقوده المبدعون والبث المباشر والبودكاست والألعاب والشراكات القائمة على الثقة. ",
    sourceEn: "IAB official event page",
    sourceAr: "صفحة الفعالية الرسمية لدى IAB",
    url: "https://www.iab.com/events/2027-iab-creatorfronts/",
    whenEn: "14–15 September 2027",
    whenAr: "١٤–١٥ سبتمبر ٢٠٢٧",
    placeEn: "New York City, USA",
    placeAr: "نيويورك، الولايات المتحدة",
    ends: "2027-09-15"
  },
  {
    titleEn: "Egypt’s National Content Creators Forum",
    titleAr: "المنتدى الوطني لصناع المحتوى والمؤثرين في مصر",
    textEn: "A national forum was announced by the State Minister for Information in November 2026. The announcement discussed professional recognition, access to official information and the development of the Egyptian digital content sector. No confirmed date or venue was stated in the cited report.",
    textAr: "أُعلن عن المنتدى من وزير الدولة للإعلام في نوفمبر ٢٠٢٦، مع طرح موضوعات الاعتراف المهني وإتاحة المعلومات الرسمية وتطوير قطاع المحتوى الرقمي المصري. ولم يحدد التقرير المشار إليه موعدًا أو مكانًا نهائيًا.",
    sourceEn: "Ahram Online",
    sourceAr: "الأهرام أونلاين",
    url: "https://english.ahram.org.eg/NewsContentP/1/581447/Egypt/Egypt%E2%80%99s-state-information-minister-pledges-support.aspx",
    whenEn: "Early 2027, date to be confirmed",
    whenAr: "أوائل ٢٠٢٧، الموعد قيد التأكيد",
    placeEn: "Egypt",
    placeAr: "مصر"
  }
];
