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
    aEn: 'Influencer Planet is a bilingual knowledge and media platform founded by Dr. Germien Amer and dedicated to the influence industry. It spans seven published books, an eighth on the way, over 100 articles, academic research, and the #Influencer_Planet podcast on Cairo Business Radio.',
    aAr: 'كوكب المؤثرين هو منصة معرفية وإعلامية ثنائية اللغة أسستها د. جرمين عامر ومخصصة لصناعة التأثير. تضم سبعة كتب منشورة وثامناً قيد الإصدار وأكثر من ١٠٠ مقال وأبحاثاً أكاديمية وبودكاست #كوكب_المؤثرين على راديو بيزنس القاهرة.',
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
    aAr: 'أصدرت سبعة كتب ووقّعت عقد كتابها الثامن «صناع النفوذ الإعلامي على كوكب المؤثرين». ومن أبرز عناوينها: نفوذ مؤثري مواقع التواصل الاجتماعي في ظل الثورة الرقمية (٢٠٢٣)، و٥٠ لقطة ميتافيرسية (٢٠٢٤ - متاح أيضاً بطريقة برايل)، وكوكب المؤثرين (٢٠٢٥)، وحكايات كوكب المؤثرين (٢٠٢٦)، ومسرح الجريمة الإلكترونية (٢٠٢٦).',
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
    qEn: 'Are there membership fees, and what benefits do members receive?',
    qAr: 'هل توجد رسوم للعضوية؟ وما المزايا التي يحصل عليها الأعضاء؟',
    aEn: 'Membership is free for the first year. Benefits may include professional visibility and training programs.',
    aAr: 'العضوية مجانية خلال السنة الأولى. وقد تشمل المزايا الظهور المهني والبرامج التدريبية.',
  },
  {
    qEn: 'Does Influencer Planet connect influencers with brands and commercial opportunities?',
    qAr: 'هل يربط «كوكب المؤثرين» صُنّاع التأثير بالعلامات التجارية والفرص التجارية؟',
    aEn: 'The platform facilitates connections between influencers and brands seeking suitable creators for marketing campaigns and partnerships. However, membership does not guarantee paid collaborations, as opportunities depend on campaign requirements and brand selection.',
    aAr: 'تُيسّر المنصة التواصل بين المؤثرين والعلامات التجارية الباحثة عن صناع محتوى مناسبين للحملات التسويقية والشراكات. ومع ذلك، لا تضمن العضوية الحصول على تعاونات مدفوعة، إذ تعتمد الفرص على متطلبات كل حملة واختيار العلامة التجارية.',
  },
  {
    qEn: 'Can researchers, academics, and industry professionals contribute to Influencer Planet or participate in its training programs?',
    qAr: 'هل يمكن للباحثين والأكاديميين والمتخصصين المساهمة في كوكب المؤثرين أو المشاركة في برامجه التدريبية؟',
    aEn: 'Absolutely. Influencer Planet welcomes research papers, articles, case studies, and expert insights. It also aims to provide specialized training, workshops, and seminars covering influencer marketing, digital communication, personal branding, media ethics, and emerging technologies.',
    aAr: 'بالتأكيد. يرحب كوكب المؤثرين بالأبحاث والمقالات ودراسات الحالة ورؤى الخبراء. كما يهدف إلى تقديم تدريبات وورش عمل وندوات متخصصة في التسويق عبر المؤثرين، والاتصال الرقمي، وبناء العلامة الشخصية، وأخلاقيات الإعلام، والتقنيات الناشئة.',
  },
  {
    qEn: 'How does Influencer Planet protect members’ personal information and submitted content?',
    qAr: 'كيف يحمي كوكب المؤثرين البيانات الشخصية للأعضاء والمحتوى الذي يقدمونه؟',
    aEn: 'Influencer Planet is committed to respecting members’ privacy and protecting their personal information and intellectual contributions. Data collection, sharing, and processing are governed by the platform’s Privacy Policy and applicable data protection laws.',
    aAr: 'يلتزم كوكب المؤثرين باحترام خصوصية الأعضاء وحماية بياناتهم الشخصية وإسهاماتهم الفكرية. ويخضع جمع البيانات ومشاركتها ومعالجتها لسياسة الخصوصية الخاصة بالمنصة وقوانين حماية البيانات المعمول بها.',
  },
];
