/**
 * Bilingual glossary of the influence industry. One entry makes one page per
 * language (/glossary/<slug>/), its search tags, structured data, sitemap row
 * and the links from related articles. Outside facts need a source.
 */
type Text = { en: string; ar: string };
export type GlossarySource = { label: string; url: string };
export type GlossaryTerm = {
  slug: string;
  name: Text;
  question: Text;
  /** Stands alone: used as the page intro, meta description source and DefinedTerm description. */
  definition: Text;
  sections: readonly { title: Text; text?: Text; points?: readonly Text[] }[];
  table?: { caption: Text; head: readonly Text[]; rows: readonly (readonly Text[])[]; note: Text };
  example: Text;
  sources?: readonly GlossarySource[];
  /** CMS article ids that cover the subject. */
  articles: readonly number[];
  related: readonly string[];
  page?: Text & { href: string };
};

export const glossaryIntro: Text = {
  en: 'Clear definitions of the terms used in the influence industry, in English and Arabic, with examples and sources.',
  ar: 'تعريفات واضحة لمصطلحات صناعة التأثير بالعربية والإنجليزية، مع أمثلة ومصادر.',
};

const course = { href: '/how-to-become-an-influencer/', en: 'How to become an influencer', ar: 'كيف تصبح مؤثرًا؟' };
const conduct = { href: '/code-of-conduct/', en: 'Influencer code of conduct', ar: 'ميثاق الشرف المهني للمؤثرين' };
const brands = { href: '/for-brands/', en: 'Influencer Planet for brands', ar: 'كوكب المؤثرين للعلامات التجارية' };
const izea = { label: 'IZEA: Influencer tiers', url: 'https://izea.com/resources/influencer-tiers/' };

export const glossary: readonly GlossaryTerm[] = [
  {
    slug: 'influencer',
    name: { en: 'Influencer', ar: 'المؤثر' },
    question: { en: 'What Is an Influencer?', ar: 'من هو المؤثر؟' },
    definition: {
      en: 'An influencer is a person who has built an audience on digital platforms and whose content can affect what that audience thinks, does or buys. The influence comes from trust and regular contact with followers, not from the number of followers alone.',
      ar: 'المؤثر هو شخص كوّن جمهوراً على المنصات الرقمية، ويستطيع محتواه أن يؤثر في آراء هذا الجمهور أو سلوكه أو قراراته الشرائية. ويأتي التأثير من الثقة والتواصل المستمر مع المتابعين، لا من عددهم وحده.',
    },
    sections: [
      {
        title: { en: 'What makes someone an influencer', ar: 'ما الذي يجعل الشخص مؤثراً؟' },
        points: [
          { en: 'A clear subject that people follow them for, such as food, finance, health or education.', ar: 'مجال واضح يتابعه الناس من أجله، مثل الطعام أو المال أو الصحة أو التعليم.' },
          { en: 'An audience that responds: it comments, shares, saves and asks questions.', ar: 'جمهور يتفاعل بالتعليق والمشاركة والحفظ وطرح الأسئلة.' },
          { en: 'Credibility, which includes accurate information and open disclosure of paid content.', ar: 'مصداقية تشمل دقة المعلومات والإفصاح الواضح عن المحتوى المدفوع.' },
        ],
      },
      {
        title: { en: 'Influencer, journalist or media professional?', ar: 'مؤثر أم صحفي أم إعلامي؟' },
        text: {
          en: 'The three can all inform the public, but they work differently. Journalists follow editorial rules such as fact-checking, several sources and the right of reply. Influencers combine personal experience, creativity, marketing and direct contact with a community. Dr. Germien Amer argues that they therefore need their own professional standards.',
          ar: 'يستطيع الثلاثة مخاطبة الجمهور، لكن طبيعة عملهم مختلفة. يلتزم الصحفي بقواعد تحريرية مثل التحقق من المعلومات وتعدد المصادر وحق الرد. أما المؤثر فيجمع بين التجربة الشخصية والإبداع والتسويق والتواصل المباشر مع مجتمعه. ولذلك ترى د. جرمين عامر أن المؤثرين يحتاجون إلى معايير مهنية خاصة بهم.',
        },
      },
    ],
    example: {
      en: 'A pharmacist who posts short videos about using medicine safely, and whose followers change how they store or take medicine as a result, is an influencer even with a small account.',
      ar: 'صيدلانية تنشر مقاطع قصيرة عن الاستخدام الآمن للدواء، فيغيّر متابعوها طريقة حفظه أو تناوله، هي مؤثرة حتى لو كان حسابها صغيراً.',
    },
    articles: [16, 15, 14],
    related: ['types-of-influencers', 'influencer-vs-content-creator', 'personal-branding'],
    page: course,
  },
  {
    slug: 'types-of-influencers',
    name: { en: 'Types of influencers', ar: 'أنواع المؤثرين' },
    question: { en: 'What Are the Types of Influencers?', ar: 'ما أنواع المؤثرين؟' },
    definition: {
      en: 'Influencers are usually grouped by audience size into nano, micro, macro and mega influencers. They can also be grouped by subject or by who runs the account, such as experts, child influencers and virtual influencers. There is no official standard, so the limits differ between companies.',
      ar: 'يُصنف المؤثرون عادةً حسب حجم الجمهور إلى نانو ومايكرو وماكرو وميجا. ويمكن تصنيفهم أيضاً حسب المجال أو طبيعة صاحب الحساب، مثل الخبراء والأطفال المؤثرين والمؤثرين الافتراضيين. ولا يوجد معيار رسمي، لذلك تختلف الحدود بين الشركات.',
    },
    sections: [
      {
        title: { en: 'Types by who is behind the account', ar: 'الأنواع حسب صاحب الحساب' },
        points: [
          { en: 'Expert: known first for a profession, such as a doctor, engineer or teacher.', ar: 'الخبير: معروف أولاً بمهنته، مثل الطبيب أو المهندس أو المعلم.' },
          { en: 'Virtual influencer: a digital character created by people with computer graphics or AI.', ar: 'المؤثر الافتراضي: شخصية رقمية ابتكرها أشخاص باستخدام الرسوم الحاسوبية أو الذكاء الاصطناعي.' },
          { en: 'Child influencer: a minor whose account is normally managed by a parent or guardian.', ar: 'الطفل المؤثر: قاصر يدير حسابه عادةً أحد الوالدين أو ولي الأمر.' },
          { en: 'Combo influencer: Dr. Amer’s name for someone who changes subject all day, from diets to investments to mental health.', ar: 'المؤثر الكومبو: وصف أطلقته د. جرمين عامر على من ينتقل بين المجالات طوال اليوم، من التغذية إلى الاستثمار إلى الصحة النفسية.' },
        ],
      },
      {
        title: { en: 'Which type should a brand choose?', ar: 'أي نوع تختاره العلامة التجارية؟' },
        text: {
          en: 'Start from the goal. Large accounts give wide awareness quickly. Smaller accounts often suit a specific city, language or interest. In every case, check audience quality, engagement and past conduct before the follower number.',
          ar: 'ابدأ من الهدف. تحقق الحسابات الكبيرة انتشاراً واسعاً بسرعة، وتناسب الحسابات الأصغر غالباً مدينة أو لغة أو اهتماماً محدداً. وفي كل الأحوال، راجع جودة الجمهور والتفاعل والسلوك السابق قبل عدد المتابعين.',
        },
      },
    ],
    table: {
      caption: { en: 'Common influencer tiers by follower count', ar: 'الفئات الشائعة للمؤثرين حسب عدد المتابعين' },
      head: [{ en: 'Tier', ar: 'الفئة' }, { en: 'Followers', ar: 'عدد المتابعين' }, { en: 'Often used for', ar: 'الاستخدام الشائع' }],
      rows: [
        [{ en: 'Nano', ar: 'نانو' }, { en: '1,000 to 10,000', ar: 'من ١٠٠٠ إلى ١٠ آلاف' }, { en: 'Local and close communities', ar: 'المجتمعات المحلية والقريبة' }],
        [{ en: 'Micro', ar: 'مايكرو' }, { en: '10,000 to 100,000', ar: 'من ١٠ آلاف إلى ١٠٠ ألف' }, { en: 'Specialized interests', ar: 'الاهتمامات المتخصصة' }],
        [{ en: 'Macro', ar: 'ماكرو' }, { en: '100,000 to 1 million', ar: 'من ١٠٠ ألف إلى مليون' }, { en: 'National reach', ar: 'الوصول على مستوى الدولة' }],
        [{ en: 'Mega', ar: 'ميجا' }, { en: 'More than 1 million', ar: 'أكثر من مليون' }, { en: 'Mass awareness', ar: 'الانتشار الجماهيري الواسع' }],
      ],
      note: {
        en: 'Some companies add a mid tier or start macro at 250,000 or 500,000 followers. Always state the limits you use.',
        ar: 'تضيف بعض الشركات فئة متوسطة، أو تبدأ فئة الماكرو من ٢٥٠ ألفاً أو ٥٠٠ ألف متابع. لذلك اذكر دائماً الحدود التي تعتمدها.',
      },
    },
    example: {
      en: 'A restaurant in Alexandria may gain more from three local nano food accounts than from one mega account whose followers live in other countries.',
      ar: 'قد يستفيد مطعم في الإسكندرية من ثلاثة حسابات محلية صغيرة متخصصة في الطعام أكثر من حساب مليوني يعيش متابعوه في دول أخرى.',
    },
    sources: [izea, { label: 'eMarketer: Nano, micro and mid-tier creators', url: 'https://www.emarketer.com/content/tracking-impact-of-nano-micro-mid-tier-creators-audience-engagement' }],
    articles: [14, 5, 6],
    related: ['influencer', 'engagement-rate', 'child-influencer'],
    page: brands,
  },
  {
    slug: 'influencer-vs-content-creator',
    name: { en: 'Influencer vs content creator', ar: 'الفرق بين المؤثر وصانع المحتوى' },
    question: { en: 'Influencer vs Content Creator: What Is the Difference?', ar: 'ما الفرق بين المؤثر وصانع المحتوى؟' },
    definition: {
      en: 'A content creator is defined by what they make: videos, photos, writing, audio or design. An influencer is defined by the effect they have on an audience’s opinions or decisions. Many people are both, but a creator can work without a following, and an influencer needs one.',
      ar: 'يُعرَّف صانع المحتوى بما ينتجه من فيديو أو صور أو كتابة أو صوت أو تصميم، ويُعرَّف المؤثر بأثره في آراء جمهوره أو قراراته. ويجمع كثيرون بين الصفتين، لكن صانع المحتوى قد يعمل دون متابعين، بينما يحتاج المؤثر إلى جمهور.',
    },
    sections: [
      {
        title: { en: 'Why the difference matters', ar: 'لماذا يهم هذا الفرق؟' },
        points: [
          { en: 'Brands pay a creator for the material and an influencer for access to an audience. Contracts should say which one is being bought.', ar: 'تدفع العلامة التجارية لصانع المحتوى مقابل المادة، وللمؤثر مقابل الوصول إلى جمهوره، ويجب أن يوضح العقد ما يتم شراؤه.' },
          { en: 'Usage rights matter most for creators. Disclosure to followers matters most for influencers.', ar: 'حقوق الاستخدام هي الأهم لصانع المحتوى، والإفصاح للمتابعين هو الأهم للمؤثر.' },
          { en: 'Beginners can earn from content skills before they have a large audience.', ar: 'يستطيع المبتدئ أن يكسب من مهارات المحتوى قبل أن يكوّن جمهوراً كبيراً.' },
        ],
      },
    ],
    table: {
      caption: { en: 'Influencer and content creator compared', ar: 'مقارنة بين المؤثر وصانع المحتوى' },
      head: [{ en: 'Point', ar: 'وجه المقارنة' }, { en: 'Content creator', ar: 'صانع المحتوى' }, { en: 'Influencer', ar: 'المؤثر' }],
      rows: [
        [{ en: 'Main value', ar: 'القيمة الأساسية' }, { en: 'Quality of the work', ar: 'جودة العمل' }, { en: 'Trust of an audience', ar: 'ثقة الجمهور' }],
        [{ en: 'Needs followers', ar: 'الحاجة إلى متابعين' }, { en: 'No', ar: 'لا' }, { en: 'Yes', ar: 'نعم' }],
        [{ en: 'Typical payment', ar: 'المقابل المعتاد' }, { en: 'For the videos, photos or text delivered', ar: 'عن الفيديوهات أو الصور أو النصوص المسلّمة' }, { en: 'For publishing to their audience', ar: 'عن النشر لجمهوره' }],
        [{ en: 'How success is measured', ar: 'قياس النجاح' }, { en: 'Quality, views and reuse', ar: 'الجودة والمشاهدات وإعادة الاستخدام' }, { en: 'Engagement, action and trust', ar: 'التفاعل والاستجابة والثقة' }],
      ],
      note: { en: 'The two roles overlap, and one contract can include both.', ar: 'يتداخل الدوران، ويمكن أن يشملهما عقد واحد.' },
    },
    example: {
      en: 'A photographer who shoots products for a shop is a content creator. If she also recommends the shop to followers who trust her taste, she is acting as an influencer.',
      ar: 'المصورة التي تصور منتجات أحد المتاجر هي صانعة محتوى. وإذا رشحت المتجر أيضاً لمتابعين يثقون في ذوقها، فهي تقوم بدور المؤثرة.',
    },
    articles: [16, 20],
    related: ['influencer', 'creator-economy', 'paid-content-disclosure'],
    page: { href: '/collaboration-agreement/', en: 'Proposed collaboration agreement', ar: 'مقترح عقد التعاون' },
  },
  {
    slug: 'creator-economy',
    name: { en: 'Creator economy', ar: 'اقتصاد صناع المحتوى' },
    question: { en: 'What Is the Creator Economy?', ar: 'ما هو اقتصاد صناع المحتوى؟' },
    definition: {
      en: 'The creator economy is the market built around people who earn from content they publish online. It includes the creators, the platforms that carry their work, the brands that pay for partnerships, and the agencies, tools and services that support them.',
      ar: 'اقتصاد صناع المحتوى هو السوق القائم على الأشخاص الذين يحققون دخلاً من المحتوى المنشور عبر الإنترنت. ويشمل صناع المحتوى، والمنصات التي تنشر أعمالهم، والعلامات التجارية التي تموّل الشراكات، والوكالات والأدوات والخدمات الداعمة لهم.',
    },
    sections: [
      {
        title: { en: 'How creators earn', ar: 'كيف يحقق صناع المحتوى دخلاً؟' },
        points: [
          { en: 'Brand partnerships and sponsored posts.', ar: 'الشراكات مع العلامات التجارية والمنشورات المدفوعة.' },
          { en: 'A share of advertising or bonus payments from platforms.', ar: 'حصة من الإعلانات أو المكافآت التي تدفعها المنصات.' },
          { en: 'Subscriptions, courses, books, events and their own products.', ar: 'الاشتراكات والدورات والكتب والفعاليات والمنتجات الخاصة.' },
          { en: 'Commission on sales made through their links.', ar: 'عمولة على المبيعات التي تتم عبر روابطهم.' },
        ],
      },
      {
        title: { en: 'How big is it?', ar: 'ما حجمه؟' },
        text: {
          en: 'Estimates differ because each study counts different things. In 2023 Goldman Sachs Research estimated the market at about 250 billion US dollars and said it could approach 480 billion by 2027. That figure describes the whole market, not what individual creators take home.',
          ar: 'تختلف التقديرات لأن كل دراسة تحسب عناصر مختلفة. في عام ٢٠٢٣ قدّرت أبحاث جولدمان ساكس حجم السوق بنحو ٢٥٠ مليار دولار، وتوقعت أن يقترب من ٤٨٠ ملياراً بحلول ٢٠٢٧. ويصف هذا الرقم السوق بالكامل، لا ما يحصل عليه كل صانع محتوى.',
        },
      },
    ],
    example: {
      en: 'A teacher who posts free lessons, sells a paid course, hires an editor and works with a stationery brand is taking part in four sides of the creator economy.',
      ar: 'معلم ينشر دروساً مجانية ويبيع دورة مدفوعة ويستعين بمونتير ويتعاون مع علامة أدوات مكتبية، يشارك في أربعة جوانب من اقتصاد صناع المحتوى.',
    },
    sources: [{ label: 'Goldman Sachs: The creator economy could approach half a trillion dollars by 2027', url: 'https://www.goldmansachs.com/insights/articles/the-creator-economy-could-approach-half-a-trillion-dollars-by-2027' }],
    articles: [27, 20, 10],
    related: ['influencer-marketing', 'influencer-vs-content-creator', 'silver-economy'],
    page: { href: '/knowledge-hub/industry-briefing/', en: 'Industry news and trends', ar: 'أخبار الصناعة واتجاهاتها' },
  },
  {
    slug: 'influencer-marketing',
    name: { en: 'Influencer marketing', ar: 'تسويق المؤثرين' },
    question: { en: 'What Is Influencer Marketing?', ar: 'ما هو التسويق عبر المؤثرين؟' },
    definition: {
      en: 'Influencer marketing is a form of marketing in which a brand works with a person whose audience trusts them, so that they present a product, service or message in their own voice. The brand may pay money or give free products, and the audience must be told about it.',
      ar: 'التسويق عبر المؤثرين هو أن تتعاون علامة تجارية مع شخص يثق فيه جمهوره ليقدم منتجاً أو خدمة أو رسالة بأسلوبه الخاص. وقد يكون المقابل مالاً أو منتجات مجانية، ويجب إخبار الجمهور بذلك.',
    },
    sections: [
      {
        title: { en: 'Steps of a sound campaign', ar: 'خطوات الحملة السليمة' },
        points: [
          { en: 'Set one goal: awareness, visits, sales or a change in behavior.', ar: 'حدد هدفاً واحداً: الوعي أو الزيارات أو المبيعات أو تغيير السلوك.' },
          { en: 'Choose people whose audience matches the customer, and check for fake followers.', ar: 'اختر من يتطابق جمهوره مع عميلك، وتحقق من عدم وجود متابعين وهميين.' },
          { en: 'Sign a contract that covers content, payment, usage rights, disclosure and cancellation.', ar: 'وقّع عقداً يشمل المحتوى والمقابل وحقوق الاستخدام والإفصاح والإلغاء.' },
          { en: 'Agree the facts, then let the influencer use their own style.', ar: 'اتفق على الحقائق، ثم اترك للمؤثر أسلوبه الخاص.' },
          { en: 'Measure the result against the goal you set, not only likes.', ar: 'قِس النتيجة وفق الهدف المحدد، لا بعدد الإعجابات فقط.' },
        ],
      },
      {
        title: { en: 'How it differs from advertising', ar: 'الفرق بينه وبين الإعلان' },
        text: {
          en: 'In an advertisement the brand speaks. In influencer marketing a person speaks to a community that already knows them. This is a digital form of word of mouth, which is why false claims or hidden payment damage both the influencer and the brand.',
          ar: 'في الإعلان تتحدث العلامة التجارية، أما في تسويق المؤثرين فيتحدث شخص إلى مجتمع يعرفه مسبقاً. وهو شكل رقمي من التوصية الشفهية، ولهذا يضر الادعاء الكاذب أو إخفاء المقابل بالمؤثر والعلامة معاً.',
        },
      },
    ],
    example: {
      en: 'A bank that wants young people to save works with a personal finance creator on three short videos, marks them as paid, and counts how many viewers open a savings account.',
      ar: 'بنك يريد تشجيع الشباب على الادخار يتعاون مع صانع محتوى مالي في ثلاثة مقاطع قصيرة، ويوضح أنها مدفوعة، ثم يحسب عدد المشاهدين الذين فتحوا حساب ادخار.',
    },
    sources: [izea],
    articles: [8, 9, 33],
    related: ['paid-content-disclosure', 'engagement-rate', 'types-of-influencers'],
    page: brands,
  },
  {
    slug: 'engagement-rate',
    name: { en: 'Engagement rate', ar: 'معدل التفاعل' },
    question: { en: 'What Is Engagement Rate and How Is It Calculated?', ar: 'ما هو معدل التفاعل وكيف يُحسب؟' },
    definition: {
      en: 'Engagement rate shows how much of an audience responds to content. The common formula is total interactions (likes, comments, shares and saves) divided by followers, multiplied by 100. It helps compare accounts of different sizes, as long as the same formula is used for all of them.',
      ar: 'يوضح معدل التفاعل نسبة الجمهور الذي يستجيب للمحتوى. والمعادلة الشائعة هي إجمالي التفاعلات (الإعجابات والتعليقات والمشاركات والحفظ) مقسوماً على عدد المتابعين ثم مضروباً في ١٠٠. ويساعد على مقارنة حسابات مختلفة الحجم بشرط استخدام المعادلة نفسها.',
    },
    sections: [
      {
        title: { en: 'Other ways to calculate it', ar: 'طرق أخرى للحساب' },
        points: [
          { en: 'By reach: interactions ÷ people who saw the post × 100. This is more exact, but only the account owner can see reach.', ar: 'حسب الوصول: التفاعلات ÷ عدد من شاهدوا المنشور × ١٠٠. وهي أدق، لكن بيانات الوصول لا تظهر إلا لصاحب الحساب.' },
          { en: 'By views: interactions ÷ views × 100. This suits short video.', ar: 'حسب المشاهدات: التفاعلات ÷ المشاهدات × ١٠٠. وتناسب الفيديو القصير.' },
          { en: 'Average several recent posts, because one viral post gives a false picture.', ar: 'احسب متوسط عدة منشورات حديثة، لأن منشوراً واحداً واسع الانتشار يعطي صورة مضللة.' },
        ],
      },
      {
        title: { en: 'What the number does not tell you', ar: 'ما الذي لا يوضحه الرقم؟' },
        text: {
          en: 'It does not show whether the interactions are real, positive or from the right country. Read the comments, look at saves and shares, and ask for audience data. Dr. Amer’s proposed criteria for influencers place engagement beside audience quality, credibility, ethics and content quality.',
          ar: 'لا يوضح الرقم ما إذا كان التفاعل حقيقياً أو إيجابياً أو من البلد المستهدف. اقرأ التعليقات، وانظر إلى الحفظ والمشاركة، واطلب بيانات الجمهور. وتضع المعايير التي اقترحتها د. جرمين عامر للمؤثرين التفاعل إلى جانب جودة الجمهور والمصداقية والأخلاقيات وجودة المحتوى.',
        },
      },
    ],
    example: {
      en: 'An account has 20,000 followers. A post receives 700 likes, 60 comments, 25 shares and 15 saves, which is 800 interactions. 800 ÷ 20,000 × 100 = 4%.',
      ar: 'حساب لديه ٢٠ ألف متابع، وحصل منشوره على ٧٠٠ إعجاب و٦٠ تعليقاً و٢٥ مشاركة و١٥ حفظاً، أي ٨٠٠ تفاعل. النتيجة: ٨٠٠ ÷ ٢٠٠٠٠ × ١٠٠ = ٤٪.',
    },
    sources: [{ label: 'Later: Influencer engagement rate', url: 'https://later.com/blog/influencer-engagement-rate/' }],
    articles: [15, 11, 13],
    related: ['types-of-influencers', 'influencer-marketing', 'influencer'],
    page: brands,
  },
  {
    slug: 'personal-branding',
    name: { en: 'Personal branding', ar: 'العلامة الشخصية' },
    question: { en: 'What Is Personal Branding?', ar: 'ما هي العلامة الشخصية؟' },
    definition: {
      en: 'Personal branding is the work of deciding what you want to be known for and showing it consistently through your content, appearance, language and conduct. For an influencer, it is the reason people remember the account and the reason a suitable brand asks to work with them.',
      ar: 'بناء العلامة الشخصية هو تحديد ما تريد أن تُعرف به، ثم إظهاره باستمرار من خلال محتواك ومظهرك ولغتك وسلوكك. وهي بالنسبة إلى المؤثر سبب تذكّر الناس لحسابه، وسبب رغبة العلامة التجارية المناسبة في التعاون معه.',
    },
    sections: [
      {
        title: { en: 'Four questions to start with', ar: 'أربعة أسئلة للبداية' },
        points: [
          { en: 'What do I know or do well enough to teach or show?', ar: 'ما الذي أعرفه أو أتقنه بما يكفي لأشرحه أو أعرضه؟' },
          { en: 'Who needs it, and which language and platform do they use?', ar: 'من يحتاج إليه؟ وما اللغة والمنصة التي يستخدمها؟' },
          { en: 'Which three words should people use to describe me?', ar: 'ما الكلمات الثلاث التي أريد أن يصفني بها الناس؟' },
          { en: 'What will I refuse to publish or promote?', ar: 'ما الذي سأرفض نشره أو الترويج له؟' },
        ],
      },
      {
        title: { en: 'Where the idea comes from', ar: 'أصل الفكرة' },
        text: {
          en: 'The term became popular after Tom Peters published “The Brand Called You” in Fast Company in 1997. He asked professionals to manage their own name with the care that a company gives its brand. His point was the value you bring to others, not only self-promotion.',
          ar: 'انتشر المصطلح بعد أن نشر توم بيترز مقاله «العلامة التي تحمل اسمك» في مجلة Fast Company عام ١٩٩٧. ودعا فيه المهنيين إلى إدارة أسمائهم بالعناية التي توليها الشركات لعلاماتها. وكان يقصد القيمة التي تقدمها للآخرين، لا الترويج للذات فقط.',
        },
      },
    ],
    example: {
      en: 'Two chefs post recipes. One posts anything popular. The other cooks only low-cost Egyptian home meals in under 30 minutes. The second is easier to remember, recommend and hire.',
      ar: 'طاهيان ينشران وصفات. ينشر الأول كل ما هو رائج، ولا يقدم الثاني إلا أكلات مصرية منزلية اقتصادية في أقل من ٣٠ دقيقة. الثاني أسهل في التذكر والترشيح والتعاقد.',
    },
    sources: [{ label: 'Tom Peters: Brand You, 25th anniversary', url: 'https://tompeters.com/brand-you-25th-anniversary/' }],
    articles: [14, 20, 11],
    related: ['influencer', 'influencer-vs-content-creator', 'digital-twin'],
    page: { href: '/stardom-hub/', en: 'Stardom Hub', ar: 'مركز النجومية' },
  },
  {
    slug: 'paid-content-disclosure',
    name: { en: 'Paid content disclosure', ar: 'الإفصاح عن المحتوى المدفوع' },
    question: { en: 'What Is Paid Content Disclosure?', ar: 'ما هو الإفصاح عن المحتوى المدفوع؟' },
    definition: {
      en: 'Paid content disclosure means telling your audience clearly that you have a relationship with a brand you are talking about. The relationship can be money, free products, a discount, a job or a family link. The audience should notice the message without having to search for it.',
      ar: 'الإفصاح عن المحتوى المدفوع هو إخبار جمهورك بوضوح بوجود علاقة تربطك بالعلامة التي تتحدث عنها. وقد تكون العلاقة مقابلاً مالياً أو منتجات مجانية أو خصماً أو وظيفة أو صلة عائلية. ويجب أن يلاحظ الجمهور ذلك دون أن يبحث عنه.',
    },
    sections: [
      {
        title: { en: 'How to disclose well', ar: 'كيف تفصح بشكل صحيح؟' },
        points: [
          { en: 'Put it with the recommendation, at the start of the caption or video.', ar: 'ضعه مع التوصية نفسها في بداية النص أو الفيديو.' },
          { en: 'Use plain words in the language of the content, such as “Paid partnership with” or “Ad”.', ar: 'استخدم كلمات واضحة بلغة المحتوى، مثل «إعلان» أو «شراكة مدفوعة مع».' },
          { en: 'In video, say it and show it on screen. In a live stream, repeat it.', ar: 'في الفيديو قلها واعرضها على الشاشة، وفي البث المباشر كررها.' },
          { en: 'Do not hide it among hashtags or behind “more”.', ar: 'لا تخفها بين الوسوم أو خلف كلمة «المزيد».' },
          { en: 'Use the platform’s paid partnership label as well as your own words.', ar: 'استخدم أداة الشراكة المدفوعة في المنصة إلى جانب كلماتك.' },
        ],
      },
      {
        title: { en: 'Is it required by law?', ar: 'هل يلزم به القانون؟' },
        text: {
          en: 'Rules differ by country. In the United States, the Federal Trade Commission expects influencers to disclose any material connection. In the United Arab Emirates, people who advertise on social media have needed an Advertiser Permit since 1 February 2026. Check the current official rules in each country you target. This page is not legal advice.',
          ar: 'تختلف القواعد من دولة إلى أخرى. في الولايات المتحدة تتوقع لجنة التجارة الفيدرالية من المؤثرين الإفصاح عن أي علاقة جوهرية بالعلامة. وفي الإمارات أصبح تصريح المعلن مطلوباً ممن يعلنون عبر وسائل التواصل منذ ١ فبراير ٢٠٢٦. راجع القواعد الرسمية الحالية في كل دولة تستهدفها، فهذه الصفحة ليست استشارة قانونية.',
        },
      },
    ],
    example: {
      en: 'Clear: “Paid partnership with [brand]. I have used this cream for two weeks.” Not clear: “Thanks to my friends at [brand]!”',
      ar: 'واضح: «شراكة مدفوعة مع [العلامة]. استخدمت هذا الكريم لمدة أسبوعين.» غير واضح: «شكراً لأصدقائي في [العلامة]!»',
    },
    sources: [
      { label: 'US Federal Trade Commission: Disclosures 101 for Social Media Influencers', url: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers' },
      { label: 'Gulf News: Advertiser Permit now mandatory in the UAE', url: 'https://gulfnews.com/uae/new-uae-law-advertiser-permit-now-mandatory-for-influencers-and-creators-for-social-media-1.500427938' },
    ],
    articles: [15, 8, 27],
    related: ['influencer-marketing', 'child-influencer', 'influencer'],
    page: conduct,
  },
  {
    slug: 'child-influencer',
    name: { en: 'Child influencer', ar: 'الطفل المؤثر' },
    question: { en: 'What Is a Child Influencer?', ar: 'من هو الطفل المؤثر؟' },
    definition: {
      en: 'A child influencer is a minor who appears regularly in online content that has an audience or earns income, on their own account or on a parent’s. Adults make the decisions, so the child’s privacy, schooling, rest, consent and earnings need special protection.',
      ar: 'الطفل المؤثر هو قاصر يظهر بانتظام في محتوى رقمي له جمهور أو يحقق دخلاً، سواء على حسابه أو على حساب أحد والديه. ولأن الكبار هم من يتخذون القرارات، تحتاج خصوصيته وتعليمه وراحته وموافقته وأرباحه إلى حماية خاصة.',
    },
    sections: [
      {
        title: { en: 'Questions for parents before publishing', ar: 'أسئلة للوالدين قبل النشر' },
        points: [
          { en: 'Does the child understand and agree, and can they say no at any time?', ar: 'هل يفهم الطفل ويوافق؟ وهل يستطيع الرفض في أي وقت؟' },
          { en: 'Does the post show the school, home, daily route or a private moment?', ar: 'هل يكشف المنشور المدرسة أو المنزل أو خط السير اليومي أو لحظة خاصة؟' },
          { en: 'Does filming take time from study, sleep or play?', ar: 'هل يأخذ التصوير من وقت الدراسة أو النوم أو اللعب؟' },
          { en: 'Is part of the income saved in the child’s name?', ar: 'هل يُدخر جزء من الدخل باسم الطفل؟' },
          { en: 'Will the child be comfortable with this post at the age of 20?', ar: 'هل سيكون الطفل راضياً عن هذا المنشور عندما يبلغ العشرين؟' },
        ],
      },
      {
        title: { en: 'What the law says', ar: 'ماذا يقول القانون؟' },
        text: {
          en: 'France adopted one of the first dedicated laws in October 2020. It covers the commercial use of images of children under 16 on online platforms, and requires authorization or a declaration in some cases and protected savings for part of the income. Other countries have different rules or none.',
          ar: 'أصدرت فرنسا أحد أوائل القوانين المتخصصة في أكتوبر ٢٠٢٠. وينظم الاستخدام التجاري لصور الأطفال دون ١٦ عاماً على المنصات الإلكترونية، ويشترط الحصول على تصريح أو تقديم إقرار في بعض الحالات، وحفظ جزء من الدخل في مدخرات محمية. وتختلف القواعد في الدول الأخرى أو لا توجد.',
        },
      },
    ],
    example: {
      en: 'A family channel pays its ten-year-old presenter into a savings account, films only at weekends, never shows the school uniform, and removes any video the child asks to delete.',
      ar: 'قناة عائلية تودع أجر مقدمها ذي العشر سنوات في حساب ادخار، وتصور في عطلة نهاية الأسبوع فقط، ولا تظهر الزي المدرسي، وتحذف أي فيديو يطلب الطفل إزالته.',
    },
    sources: [
      { label: 'Better Internet for Kids (European Commission): French law of 19 October 2020', url: 'https://better-internet-for-kids.europa.eu/en/knowledge-hub/law-october-19-2020-aimed-regulating-commercial-exploitation-image-children-under-age' },
    ],
    articles: [6],
    related: ['paid-content-disclosure', 'types-of-influencers', 'phubbing'],
    page: conduct,
  },
  {
    slug: 'digital-twin',
    name: { en: 'Digital twin of an influencer', ar: 'التوأم الرقمي للمؤثر' },
    question: { en: 'What Is an Influencer’s Digital Twin?', ar: 'ما هو التوأم الرقمي للمؤثر؟' },
    definition: {
      en: 'An influencer’s digital twin is an AI copy of a real person that reproduces their face, voice and way of speaking, so it can present content or answer followers for them. In industry, the same term means a virtual model of a physical object that stays updated with live data.',
      ar: 'التوأم الرقمي للمؤثر هو نسخة بالذكاء الاصطناعي من شخص حقيقي تحاكي وجهه وصوته وطريقة حديثه، فتستطيع تقديم المحتوى أو الرد على المتابعين نيابةً عنه. وفي الصناعة يعني المصطلح نموذجاً افتراضياً لشيء مادي يُحدَّث ببيانات مباشرة.',
    },
    sections: [
      {
        title: { en: 'Digital twin, virtual influencer or AI assistant?', ar: 'توأم رقمي أم مؤثر افتراضي أم مساعد ذكي؟' },
        points: [
          { en: 'Digital twin: a copy of a real person.', ar: 'التوأم الرقمي: نسخة من شخص حقيقي.' },
          { en: 'Virtual influencer: an invented character with no real person behind the face.', ar: 'المؤثر الافتراضي: شخصية مبتكرة لا يقف خلف وجهها شخص حقيقي.' },
          { en: 'AI assistant: a tool that helps write, analyze or schedule and does not appear as anyone.', ar: 'المساعد الذكي: أداة تساعد في الكتابة أو التحليل أو الجدولة ولا تظهر في صورة أحد.' },
        ],
      },
      {
        title: { en: 'What to agree before using one', ar: 'ما الذي يجب الاتفاق عليه قبل استخدامه؟' },
        points: [
          { en: 'Who owns the copy, and what happens when the contract ends.', ar: 'من يملك النسخة، وماذا يحدث لها عند انتهاء العقد.' },
          { en: 'Which subjects and products the copy may not speak about.', ar: 'الموضوعات والمنتجات التي لا يجوز للنسخة الحديث عنها.' },
          { en: 'How the audience is told that it is watching or talking to AI.', ar: 'كيف يُخبَر الجمهور بأنه يشاهد ذكاءً اصطناعياً أو يتحدث إليه.' },
          { en: 'Who is responsible if the copy says something false.', ar: 'من المسؤول إذا قالت النسخة معلومة خاطئة.' },
        ],
      },
    ],
    example: {
      en: 'A creator who speaks only Arabic uses an approved twin to publish the same lesson in English, with a visible note that the voice and image are AI-generated.',
      ar: 'صانع محتوى يتحدث العربية فقط يستخدم توأماً معتمداً لنشر الدرس نفسه بالإنجليزية، مع تنبيه ظاهر بأن الصوت والصورة مولّدان بالذكاء الاصطناعي.',
    },
    sources: [{ label: 'IBM: What is a digital twin?', url: 'https://www.ibm.com/topics/digital-twin' }],
    articles: [5, 2],
    related: ['types-of-influencers', 'personal-branding', 'paid-content-disclosure'],
    page: { href: '/articles/', en: 'All articles', ar: 'كل المقالات' },
  },
  {
    slug: 'phubbing',
    name: { en: 'Phubbing', ar: 'الفابينج' },
    question: { en: 'What Is Phubbing?', ar: 'ما هو الفابينج (Phubbing)؟' },
    definition: {
      en: 'Phubbing means ignoring the person you are with by looking at your phone. The word joins “phone” and “snubbing”. It can happen between friends, couples, colleagues, and parents and children, and the person ignored may feel less important than the screen.',
      ar: 'الفابينج هو تجاهل الشخص الموجود معك بسبب الانشغال بالهاتف. وتجمع الكلمة بين Phone أي هاتف وSnubbing أي تجاهل. وقد يحدث بين الأصدقاء والأزواج والزملاء والآباء والأبناء، وقد يشعر من يتم تجاهله بأنه أقل أهمية من الشاشة.',
    },
    sections: [
      {
        title: { en: 'Where the word comes from', ar: 'أصل الكلمة' },
        text: {
          en: 'The word was coined in Australia in May 2012, in a session that the advertising agency McCann organized with language specialists while the Macquarie Dictionary observed. It was then used in a campaign against the habit and later in academic studies.',
          ar: 'ظهرت الكلمة في أستراليا في مايو ٢٠١٢ خلال جلسة نظمتها وكالة الإعلان ماكان مع متخصصين في اللغة بحضور قاموس ماكواري كمراقب. ثم استُخدمت في حملة ضد هذه العادة، وبعدها في دراسات أكاديمية.',
        },
      },
      {
        title: { en: 'How to reduce it', ar: 'كيف نقلل منه؟' },
        points: [
          { en: 'Keep phones off the table during meals.', ar: 'أبعد الهواتف عن المائدة أثناء الطعام.' },
          { en: 'If you must reply, say so, reply, and put the phone away.', ar: 'إذا كان الرد ضرورياً، فأخبر من معك ثم رد وأبعد الهاتف.' },
          { en: 'Parents should follow the rules they set for their children.', ar: 'على الآباء الالتزام بالقواعد التي يضعونها لأبنائهم.' },
          { en: 'Creators can set fixed hours for answering followers.', ar: 'يمكن لصناع المحتوى تحديد ساعات ثابتة للرد على المتابعين.' },
        ],
      },
    ],
    example: {
      en: 'A father tells his son to leave the phone, then scrolls through messages while the son is talking to him. The son has just been phubbed.',
      ar: 'أب يطلب من ابنه ترك الهاتف، ثم يتصفح رسائله بينما يتحدث إليه الابن. هذا هو الفابينج.',
    },
    sources: [
      { label: 'Macquarie Dictionary: Ever been phubbed?', url: 'https://www.macquariedictionary.com.au/ever-been-phubbed/' },
      { label: 'Merriam-Webster: Words we’re watching, phubbing', url: 'https://www.merriam-webster.com/wordplay/phubbing-words-we\'re-watching' },
    ],
    articles: [12, 7],
    related: ['child-influencer', 'influencer', 'engagement-rate'],
    page: { href: '/knowledge-hub/', en: 'Knowledge Hub', ar: 'مركز المعرفة' },
  },
  {
    slug: 'silver-economy',
    name: { en: 'Silver economy', ar: 'الاقتصاد الفضي' },
    question: { en: 'What Is the Silver Economy?', ar: 'ما هو الاقتصاد الفضي؟' },
    definition: {
      en: 'The silver economy covers the products, services and jobs connected with the needs and spending of older people. European studies usually count people aged 50 and over, while other studies start at 60 or 65. It includes health, housing, travel, finance, technology and media.',
      ar: 'يشمل الاقتصاد الفضي المنتجات والخدمات والوظائف المرتبطة باحتياجات كبار السن وإنفاقهم. وتحسب الدراسات الأوروبية عادةً من هم في سن الخمسين فأكثر، بينما تبدأ دراسات أخرى من الستين أو الخامسة والستين. ويضم الصحة والسكن والسفر والمال والتكنولوجيا والإعلام.',
    },
    sections: [
      {
        title: { en: 'Why it matters to creators and brands', ar: 'لماذا يهم صناع المحتوى والعلامات التجارية؟' },
        points: [
          { en: 'A study for the European Commission valued Europe’s silver economy at 3.7 trillion euros in 2015.', ar: 'قدّرت دراسة أُعدت للمفوضية الأوروبية قيمة الاقتصاد الفضي في أوروبا بنحو ٣٫٧ تريليون يورو في عام ٢٠١٥.' },
          { en: 'Older people are creators as well as consumers. Their professional experience is content.', ar: 'كبار السن صناع محتوى أيضاً وليسوا مستهلكين فقط، وخبرتهم المهنية محتوى بحد ذاتها.' },
          { en: 'Little content is made for them, and much of it relies on stereotypes.', ar: 'المحتوى الموجه إليهم قليل، ويعتمد جزء كبير منه على الصور النمطية.' },
        ],
      },
      {
        title: { en: 'Making content for older audiences', ar: 'تقديم محتوى لكبار السن' },
        points: [
          { en: 'Use larger text, clear sound and captions.', ar: 'استخدم نصاً أكبر وصوتاً واضحاً وترجمة مكتوبة.' },
          { en: 'Show people with different lives and abilities, not one image of old age.', ar: 'اعرض أشخاصاً مختلفين في حياتهم وقدراتهم، لا صورة واحدة للشيخوخة.' },
          { en: 'Explain how to avoid online fraud before you ask anyone to buy or register.', ar: 'اشرح كيفية تجنب الاحتيال الإلكتروني قبل أن تطلب من أحد الشراء أو التسجيل.' },
        ],
      },
    ],
    example: {
      en: 'A retired accountant who explains pensions and digital payments to people of his own age is a silver influencer working in the silver economy.',
      ar: 'محاسب متقاعد يشرح المعاشات والمدفوعات الرقمية لمن هم في مثل سنه هو مؤثر فضي يعمل في الاقتصاد الفضي.',
    },
    sources: [{ label: 'European Commission: Growing the European Silver Economy, background paper', url: 'https://digital-strategy.ec.europa.eu/en/library/growing-silver-economy-background-paper' }],
    articles: [25, 24, 4],
    related: ['creator-economy', 'influencer-marketing', 'digital-twin'],
    page: { href: '/research/', en: 'Research and reports', ar: 'الأبحاث والتقارير' },
  },
];

export const glossaryPath = (slug: string) => `/glossary/${slug}/`;
export const findTerm = (normalizedPath: string) => glossary.find((term) => `/glossary/${term.slug}` === normalizedPath);
