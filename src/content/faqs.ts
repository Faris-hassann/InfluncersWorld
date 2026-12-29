// Shared by the visible FAQ section and the FAQPage structured data (src/lib/seo.ts).
export type Faq = { qEn: string; qAr: string; aEn: string; aAr: string };

export const faqs: readonly Faq[] = [
  {
    qEn: 'Who is Dr. Germien Amer?',
    qAr: 'من هي د. جرمين عامر؟',
    aEn: 'Dr. Germien Amer is an Egyptian writer, media professional and corporate communication expert, and the founder of Influencer Planet. She holds a PhD in Mass Communication, has more than 25 years of experience in media and communication, and is a member of the Arab Media Union and the Egyptian Writers’ Union.',
    aAr: 'د. جرمين عامر كاتبة وإعلامية مصرية وخبيرة في الاتصالات المؤسسية، ومؤسسة كوكب المؤثرين. تحمل دكتوراه في الإعلام والاتصال الجماهيري، وتمتلك خبرة تتجاوز ٢٥ عاماً في الإعلام والاتصال، وهي عضو اتحاد الإعلاميين العرب واتحاد كتاب مصر.',
  },
  {
    qEn: 'What is Influencer Planet (كوكب المؤثرين)?',
    qAr: 'ما هو كوكب المؤثرين (Influencer Planet)؟',
    aEn: 'Influencer Planet is a bilingual knowledge and media platform founded by Dr. Germien Amer and dedicated to the influence industry. It spans seven published books, an eighth on the way, more than 120 articles, academic research, and the #Influencer_Planet podcast on Cairo Business Radio.',
    aAr: 'كوكب المؤثرين هو منصة معرفية وإعلامية ثنائية اللغة أسستها د. جرمين عامر ومخصصة لصناعة التأثير. تضم سبعة كتب منشورة وثامناً قيد الإصدار وأكثر من ١٢٠ مقالًا وأبحاثاً أكاديمية وبودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة.',
  },
  {
    qEn: 'Is Influencer Planet the same as Influencers Planet or Planet of Influencers?',
    qAr: 'هل «كوكب المؤثرين» هو نفسه Influencers Planet أو Planet of Influencers؟',
    aEn: 'Yes. Influencer Planet is the official English name of كوكب المؤثرين. People also search for it as Influencers Planet, Influencer Planets or Planet of Influencers. They all mean this platform, founded by Dr. Germien Amer, and its official website is influencer-planet.com.',
    aAr: 'نعم. «كوكب المؤثرين» هو الاسم العربي للمنصة، واسمها الرسمي بالإنجليزية Influencer Planet. ويبحث عنها البعض أيضًا باسم Influencers Planet أو Planet of Influencers أو «كوكب الإنفلونسرز». وكلها تشير إلى هذه المنصة التي أسستها د. جرمين عامر، وموقعها الرسمي influencer-planet.com.',
  },
  {
    qEn: 'Is Influencer Planet for influencers in the Middle East?',
    qAr: 'هل كوكب المؤثرين مخصص للمؤثرين في الشرق الأوسط؟',
    aEn: 'Influencer Planet is a planet of influencers, creators, researchers and brands, with its roots in Egypt and the Arab region. Everything is published in Arabic and English, and there is no minimum follower count to join.',
    aAr: 'كوكب المؤثرين مجتمع يجمع المؤثرين وصناع المحتوى والباحثين والعلامات التجارية، وتمتد جذوره في مصر والمنطقة العربية. يُنشر محتواه بالعربية والإنجليزية، ولا يشترط حدًا أدنى لعدد المتابعين للانضمام.',
  },
  {
    qEn: 'How can I learn to become an influencer?',
    qAr: 'كيف أتعلم أن أصبح مؤثرًا؟',
    aEn: 'Start with our guide, How to Become an Influencer, then apply for training at the Educational Hub. Our team will contact you to understand your level and recommend the training that suits you.',
    aAr: 'ابدأ بدليل «كيف تصبح مؤثرًا؟»، ثم قدّم للتدريب في المركز التعليمي. سيتواصل معك فريقنا للتعرف على مستواك وترشيح التدريب المناسب لك.',
  },
  {
    qEn: 'What books has Dr. Germien Amer written?',
    qAr: 'ما هي الكتب التي ألّفتها د. جرمين عامر؟',
    aEn: 'She has published seven books and signed the agreement for her eighth, The Architects of Media Influence on Influencer Planet. Titles include The Influence of Social Media Influencers on Youth in the Digital Revolution (2023), 50 Metaverse Snapshots (2024, also in Braille), Influencer Planet (2025), Tales of Influencer Planet (2026), and Cyber Crime Theatre (2026).',
    aAr: 'أصدرت سبعة كتب ووقّعت عقد كتابها الثامن «صناع النفوذ الإعلامي على كوكب المؤثرين». ومن أبرز عناوينها: نفوذ المؤثرين لمواقع التواصل الاجتماعي في ظل الثورة الرقمية (٢٠٢٣)، و٥٠ لقطة ميتافيرسية (٢٠٢٤ - متاح أيضاً بطريقة برايل)، وكوكب المؤثرين (٢٠٢٥)، وحكايات كوكب المؤثرين (٢٠٢٦)، ومسرح الجريمة الإلكترونية (٢٠٢٦).',
  },
  {
    qEn: 'What is the code of conduct for influencers?',
    qAr: 'ما هو ميثاق الشرف المهني للمؤثرين؟',
    aEn: 'Dr. Amer launched the region’s first ethical and professional code of conduct for influencers segmented by age, establishing clear standards for transparency, paid-content disclosure, and child influencer protection.',
    aAr: 'أطلقت د. عامر أول ميثاق شرف مهني وأخلاقي للمؤثرين في المنطقة مصنفاً حسب الفئات العمرية، ليضع معايير واضحة للشفافية والإفصاح عن المحتوى المدفوع وحماية الأطفال المؤثرين.',
  },
  {
    qEn: 'How can I invite Dr. Germien Amer to speak?',
    qAr: 'كيف يمكنني دعوة د. جرمين عامر للتحدث؟',
    aEn: 'Use the Contact us form below and select Speaking invitation or Media inquiry. Include the event date, format, audience, and language (Arabic or English).',
    aAr: 'استخدم نموذج «تواصل معنا» أدناه واختر «دعوة للتحدث» أو «استفسار إعلامي»، مع توضيح تاريخ الفعالية وطبيعتها والجمهور واللغة (العربية أو الإنجليزية).',
  },
  {
    qEn: 'What benefits are included in each membership category?',
    qAr: 'ما المزايا التي تشملها كل فئة من فئات العضوية؟',
    aEn: 'Influencer Planet offers free membership for one year, designed to serve different audiences, including influencers and content creators, brands, media professionals, researchers and academics. Membership benefits may vary according to the selected category and its associated services. For details, please contact our team through the Membership section or the official contact channels.',
    aAr: 'يقدم كوكب المؤثرين عضوية مجانية لمدة عام واحد، صُممت لخدمة فئات مختلفة تشمل المؤثرين وصناع المحتوى والعلامات التجارية والإعلاميين والباحثين والأكاديميين. وقد تختلف مزايا العضوية وفقًا للفئة المختارة والخدمات المرتبطة بها. ولمزيد من التفاصيل، يرجى التواصل مع فريقنا من خلال قسم العضوية أو قنوات التواصل الرسمية.',
  },
  {
    qEn: 'How can brands collaborate with influencers through Influencer Planet?',
    qAr: 'كيف يمكن للعلامات التجارية التعاون مع المؤثرين من خلال كوكب المؤثرين؟',
    aEn: 'Influencer Planet aims to connect brands and organizations with influencers and content creators whose profiles, expertise and audiences align with their communication and marketing objectives. Brands can submit collaboration requests through the dedicated Brands Membership section, specifying their campaign goals, target audience, preferred platforms and collaboration requirements. Our team can help facilitate connections and explore suitable partnership opportunities.',
    aAr: 'يسعى كوكب المؤثرين إلى ربط العلامات التجارية والمؤسسات بالمؤثرين وصناع المحتوى الذين تتوافق ملفاتهم وخبراتهم وجماهيرهم مع أهدافها الاتصالية والتسويقية. ويمكن للعلامات التجارية تقديم طلبات التعاون من خلال قسم عضوية العلامات التجارية، مع تحديد أهداف الحملة والجمهور المستهدف والمنصات المفضلة ومتطلبات التعاون. ويمكن لفريقنا المساعدة في تيسير التواصل واستكشاف فرص الشراكة المناسبة.',
  },
  {
    qEn: 'Does Influencer Planet connect influencers with brands and commercial opportunities?',
    qAr: 'هل يربط «كوكب المؤثرين» صُنّاع التأثير بالعلامات التجارية والفرص التجارية؟',
    aEn: 'The platform facilitates connections between influencers and brands seeking suitable creators for marketing campaigns and partnerships. However, membership does not guarantee paid collaborations, as opportunities depend on campaign requirements and brand selection.',
    aAr: 'تُيسّر المنصة التواصل بين المؤثرين والعلامات التجارية الباحثة عن صناع محتوى مناسبين للحملات التسويقية والشراكات. ومع ذلك، لا تضمن العضوية الحصول على تعاونات مدفوعة، إذ تعتمد الفرص على متطلبات كل حملة واختيار العلامة التجارية.',
  },
  {
    qEn: 'Can researchers, academics and media professionals contribute articles, studies and research?',
    qAr: 'هل يمكن للباحثين والأكاديميين والإعلاميين المساهمة بالمقالات والدراسات والأبحاث؟',
    aEn: 'Influencer Planet welcomes contributions from researchers, academics, media professionals and industry experts who wish to enrich knowledge and advance professional discussions around influencer communication and the digital media industry. Contributors are invited to submit articles, academic studies, research papers, expert opinions and analytical insights covering topics such as influencer marketing, digital communication, media literacy, artificial intelligence, digital ethics and the social impact of influence. All submissions are subject to editorial review and approval before publication.',
    aAr: 'يرحب كوكب المؤثرين بمساهمات الباحثين والأكاديميين والإعلاميين وخبراء الصناعة الراغبين في إثراء المعرفة وتطوير النقاش المهني حول اتصالات المؤثرين وصناعة الإعلام الرقمي. وندعو المساهمين إلى تقديم المقالات والدراسات الأكاديمية والأوراق البحثية وآراء الخبراء والرؤى التحليلية في موضوعات مثل التسويق عبر المؤثرين، والاتصال الرقمي، والثقافة الإعلامية، والذكاء الاصطناعي، والأخلاقيات الرقمية، والأثر الاجتماعي للتأثير. وتخضع جميع المساهمات للمراجعة التحريرية والموافقة قبل النشر.',
  },
  {
    qEn: 'Does Influencer Planet offer professional training, workshops and consultancy, and how can applicants participate?',
    qAr: 'هل يقدم كوكب المؤثرين تدريبًا مهنيًا وورش عمل واستشارات؟ وكيف يمكن المشاركة؟',
    aEn: 'Yes. Influencer Planet aims to support the professional development of influencers, content creators, brands and media professionals through specialized training programs, workshops, knowledge-sharing initiatives and consultancy services. Topics may include personal branding, content creation, influencer marketing strategies, digital reputation management, responsible influence, media ethics and the effective use of artificial intelligence in content production. To take part in training, attend a workshop or request a consultation, send your inquiry through the Contact Us section. Upcoming activities and registration opportunities are also announced through our official communication channels.',
    aAr: 'نعم. يهدف كوكب المؤثرين إلى دعم التطور المهني للمؤثرين وصناع المحتوى والعلامات التجارية والإعلاميين من خلال برامج تدريبية متخصصة وورش عمل ومبادرات لتبادل المعرفة وخدمات استشارية. وقد تشمل الموضوعات بناء العلامة الشخصية، وصناعة المحتوى، واستراتيجيات التسويق عبر المؤثرين، وإدارة السمعة الرقمية، والتأثير المسؤول، وأخلاقيات الإعلام، والاستخدام الفعّال للذكاء الاصطناعي في إنتاج المحتوى. وللمشاركة في البرامج التدريبية أو حضور ورش العمل أو طلب استشارة، أرسل استفسارك من خلال قسم «تواصل معنا». كما نعلن عن الأنشطة القادمة وفرص التسجيل عبر قنوات التواصل الرسمية.',
  },
  {
    qEn: 'How does Influencer Planet protect members’ personal information and submitted content?',
    qAr: 'كيف يحمي كوكب المؤثرين البيانات الشخصية للأعضاء والمحتوى الذي يقدمونه؟',
    aEn: 'Influencer Planet is committed to respecting members’ privacy and protecting their personal information and intellectual contributions. Data collection, sharing, and processing are governed by the platform’s Privacy Policy and applicable data protection laws.',
    aAr: 'يلتزم كوكب المؤثرين باحترام خصوصية الأعضاء وحماية بياناتهم الشخصية وإسهاماتهم الفكرية. ويخضع جمع البيانات ومشاركتها ومعالجتها لسياسة الخصوصية الخاصة بالمنصة وقوانين حماية البيانات المعمول بها.',
  },
];
